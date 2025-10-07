<script setup>
import { info } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { getLastWeekSunday } from '@/utils/time';
import {
    addDays,
    differenceInDays,
    differenceInHours,
    differenceInMinutes,
    endOfDay,
    format,
    startOfWeek,
    subDays
} from 'date-fns';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import Dropdown from '../other/Dropdown.vue';
import EventNote from './EventNote.vue';
import PlayerRankList from './PlayerRankList.vue';
import Reward from './Reward.vue';

const rankType = ['victories', 'winner', 'rich'];

const props = defineProps({
    activeTabProp: Number
});

const weekType = [
    {
        label: '本週',
        isSanpShot: false,
        date: subDays(new Date(), 1)
    },
    {
        label: '上週',
        isSanpShot: true,
        date: getLastWeekSunday(new Date())
    }
];

const now = ref(new Date());
const activeWeek = ref(weekType[0]);
const isSwitchingTab = ref(false);

const handleTabOrWeekChange = async (changingTab = false) => {
    myRankData.value = {};
    const targetWeek = changingTab ? weekType[0] : activeWeek.value;
    await getRankList(targetWeek);
    if (changingTab) activeWeek.value = weekType[0];
};

const week = computed(() => {
    const start = startOfWeek(now.value, { weekStartsOn: 1 }); // 週一開始
    const end = endOfDay(addDays(start, 6)); // 週日23:59:59結束

    // 計算倒數計時：從 now 到 end 的剩餘時間
    const countdownDays = differenceInDays(end, now.value);
    const countdownHours = differenceInHours(end, now.value) % 24;
    const countdownMinutes = differenceInMinutes(end, now.value) % 60;
    const countdown = `${countdownDays}天${countdownHours}小時${countdownMinutes}分鐘`;

    return countdown;
});

const requestRankingType = computed(() => {
    return rankType[props.activeTabProp];
});

const playerRankList = ref([]);
const myRankData = ref({
    rank: '',
    game: '',
    score: 0
});

async function getRankList(acitveWeek) {
    showLoading();
    try {
        const params = {
            is_snapshot: acitveWeek.isSanpShot,
            type: requestRankingType.value || 'victories',
            time_spec: format(acitveWeek.date, 'yyyyMMdd')
        };
        const result = await info(params);

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const { officialProfile } = useUserInfoStore();

            const list =
                data?.map((d, index) => {
                    const [userId, seqId, name, vip, game] =
                        d.Member.split('|');
                    const rank = index + 1; // 名次

                    return {
                        score: d.Score,
                        rank,
                        userId,
                        seqId,
                        name,
                        vip,
                        game
                    };
                }) || [];
            playerRankList.value = list;

            // 找排行榜內 自己分數最高的資料
            const myHighestScoreData = playerRankList.value.find(
                (d) => d.userId === officialProfile.userId
            );

            if (myHighestScoreData) {
                myRankData.value = {
                    rank: myHighestScoreData.rank,
                    game: myHighestScoreData.game,
                    score: myHighestScoreData.score
                };
            }

            if (
                playerRankList.value.length !== 0 &&
                Object.keys(myRankData.value).length === 0
            ) {
                myRankData.value = {
                    rank: officialProfile.vip < 2 ? '資格不符合' : '未上榜'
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
        // 判斷目前是否為切換排行榜分頁
        isSwitchingTab.value = true;
        await handleTabOrWeekChange(isSwitchingTab);
        isSwitchingTab.value = false;
    },
    {
        immediate: true
    }
);

watch(
    () => activeWeek.value,
    async () => {
        // 若目前不是切換分頁，則進行週的切換
        if (!isSwitchingTab.value) {
            await handleTabOrWeekChange(isSwitchingTab.value);
        }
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
        class="ranking-list-board flex flex-col gap-y-2 px-8 pb-20 overflow-y-auto text-[#333333]"
    >
        <!-- 剩餘時間 -->
        <div
            class="w-full flex items-center"
            :class="[
                activeTabProp !== constant.RankListTab.Rich
                    ? 'justify-between'
                    : 'justify-end'
            ]"
        >
            <span
                v-if="activeTabProp !== constant.RankListTab.Rich"
                class="tracking-widest font-bold"
            >
                剩餘：{{ activeWeek.label === '本週' ? week : '已結算' }}
            </span>
            <Dropdown :dropdown-list="weekType" v-model="activeWeek" />
        </div>

        <!-- 排行榜 -->
        <PlayerRankList
            :active-tab="props.activeTabProp"
            :rank-list="playerRankList"
            :my-rank="myRankData"
            :key="props.activeTabProp"
        />
        <!-- 排名獎勵 -->
        <Reward
            v-if="props.activeTabProp !== 2"
            :active-tab-prop="props.activeTabProp"
        />

        <!-- 注意事項 -->
        <EventNote :acitve-tab="props.activeTabProp" />
    </div>
</template>
<style scoped>
.ranking-list-board {
    max-height: calc(100vh - 130px);
}
</style>
