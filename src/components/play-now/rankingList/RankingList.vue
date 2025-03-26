<script setup>
import { info } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import {
    addDays,
    differenceInDays,
    differenceInHours,
    differenceInMinutes,
    endOfDay,
    startOfWeek
} from 'date-fns';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import AddFirendPopup from '../popup/AddFirendPopup.vue';
import EventNote from './EventNote.vue';
import PlayerRankList from './PlayerRankList.vue';
import Reward from './Reward.vue';

const props = defineProps({
    activeTabProp: Number
});

const { open } = usePoup();

const now = ref(new Date());
const week = computed(() => {
    const start = startOfWeek(now.value, { weekStartsOn: 1 }); // 週一開始
    const end = endOfDay(addDays(start, 7)); // 下週一結束

    // 計算倒數計時：從 now 到 end 的剩餘時間
    const countdownDays = differenceInDays(end, now.value);
    const countdownHours = differenceInHours(end, now.value) % 24;
    const countdownMinutes = differenceInMinutes(end, now.value) % 60;
    const countdown = `${countdownDays}天${countdownHours}小時${countdownMinutes}分鐘`;

    return countdown;
});

function openAddFriend(userName) {
    open(AddFirendPopup, {
        searchUserName: userName
    });
}

/** 請求 api 的排行榜類型
 *  lucky: 常勝排行榜
 *  winner: 大贏家排行榜
 *  rich: 富豪排行榜 */
const requestRankingType = computed(() => {
    const rankType = {
        [constant.RankListTab.Winning]: 'lucky',
        [constant.RankListTab.BigWinner]: 'winner',
        [constant.RankListTab.Rich]: 'rich'
    };
    return rankType[props.activeTabProp];
});

const playerRankList = ref([]);
const myRankData = ref({});

async function getRankList() {
    showLoading();
    try {
        const result = await info({
            type: requestRankingType.value
        });

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const { officialProfile } = useUserInfoStore();

            const list = data?.map((d, index) => {
                const [userId, seqId, name, vip] = d.Member.split('|');
                const rank = index + 1; // 名次

                // 如果有自己的資料 表示有上榜
                if (
                    officialProfile.vip >= 2 &&
                    userId === officialProfile.userId
                ) {
                    myRankData.value = {
                        rank,
                        score: d.Score
                    };
                }

                return {
                    score: d.Score,
                    rank,
                    userId,
                    seqId,
                    name,
                    vip
                };
            });
            playerRankList.value = list;

            if (
                playerRankList.value.length !== 0 &&
                Object.keys(myRankData.value).length === 0
            ) {
                myRankData.value = {
                    rank: officialProfile.vip <= 2 ? '資格不符合' : '未上榜'
                };
            }
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

watch(
    () => props.activeTabProp,
    async () => {
        await getRankList();
    },
    {
        immediate: true
    }
);

let timer = null;
onMounted(async () => {
    // 每秒更新時間
    timer = setInterval(() => {
        now.value = new Date();
    }, 1000);
});

onUnmounted(() => {
    clearInterval(timer);
});
</script>
<template>
    <div
        class="flex flex-col gap-y-2 px-4 max-h-[80dvh] pb-20 overflow-y-scroll"
    >
        <!-- 剩餘時間 -->
        <div class="w-full flex justify-between items-center">
            <span class="tracking-widest text-white">剩餘：{{ week }}</span>
        </div>

        <!-- 排行榜 -->
        <PlayerRankList
            :rank-list="playerRankList"
            :my-rank="myRankData"
            @search-user="(userName) => openAddFriend(userName)"
        />
        <!-- 排名獎勵 -->
        <Reward
            v-if="props.activeTabProp !== constant.RankListTab.Rich"
            :active-tab-prop="props.activeTabProp"
        />
        <!-- 注意事項 -->
        <EventNote />
    </div>
</template>
