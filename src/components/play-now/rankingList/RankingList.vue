<script setup>
import { info } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useAvatar } from '@/composables/useAvatar';
import { usePoup } from '@/composables/usePopup';
import { formatWithCommas } from '@/utils/common';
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
import Dropdown from '../other/Dropdown.vue';
import AddFirendPopup from '../popup/AddFirendPopup.vue';
import EventNote from './EventNote.vue';
import Reward from './Reward.vue';

const timeRange = [
    {
        label: '本周',
        value: 'week'
    },
    {
        label: '上周',
        value: 'lastWeek'
    }
];

const props = defineProps({
    activeTabProp: Number
});

const { open } = usePoup();
const { getAvatar } = useAvatar();

const selectedTime = ref(timeRange[0]);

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

function addFriend() {
    open(AddFirendPopup, {
        searchUserName: '喔喔喔'
    });
}

/** 請求 api 的排行榜類型
 *  lucky: 常勝排行榜
 *  winner: 大贏家排行榜
 *  rich: 富豪排行榜 */
const requestRankingType = ['lucky', 'winner', 'rich'];
async function getRankList() {
    showLoading();
    try {
        const rankType = requestRankingType[props.activeTabProp];
        const result = await info({
            type: rankType
        });

        console.log(result);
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
        <!-- 剩餘時間 & 區間 -->
        <div class="w-full flex justify-between items-center">
            <span class="tracking-widest text-white">剩餘：{{ week }}</span>
            <Dropdown v-model="selectedTime" :dropdown-list="timeRange" />
        </div>
        <!-- 排名 & 累計分 -->
        <div class="flex justify-between items-center my-2 text-white">
            <div>目前排名：100</div>
            <div>
                累計贏分：
                <span class="text-yellow-400">
                    {{ formatWithCommas(99.99) }}
                </span>
            </div>
        </div>
        <!-- 排行榜 -->
        <ul
            class="flex flex-col gap-y-2 min-h-fit max-h-72 w-full overflow-auto"
        >
            <li
                class="flex items-center gap-x-2 cursor-pointer"
                @click="addFriend()"
            >
                <!-- 名次 -->
                <img class="w-8 h-8" :src="getAvatar()" alt="" />
                <!-- 頭像 -->
                <img class="w-10 h-10" :src="getAvatar()" alt="" />
                <!-- 資訊 -->
                <div class="w-full flex flex-col items-center">
                    <div class="w-full flex justify-between">
                        <span class="text-white text-shadow-bk">
                            暱稱最長保留九個字
                        </span>
                        <span class="text-white text-shadow-bk">累計贏分</span>
                    </div>

                    <div class="w-full flex justify-between items-end">
                        <img
                            class="w-14"
                            src="@/assets/images/play-now/vip/vip-03.png"
                            alt=""
                        />
                        <span class="text-yellow-400 text-shadow-bk text-lg">
                            {{ formatWithCommas(999999999) }}
                        </span>
                    </div>
                </div>
            </li>
        </ul>
        <!-- 排名獎勵 -->
        <Reward
            v-if="props.activeTabProp !== constant.RankListTab.Rich"
            :active-tab-prop="props.activeTabProp"
        />
        <!-- 注意事項 -->
        <EventNote />
    </div>
</template>
