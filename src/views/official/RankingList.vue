<script setup>
import { officialInfo } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import EventPharse from '@/components/official/event/EventPharse.vue';
import { useCountdown } from '@/composables/useCountdown';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { getLastWeekSunday } from '@/utils/time';
import { format, subDays } from 'date-fns';
import { es } from 'date-fns/locale';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    markRaw,
    onMounted,
    provide,
    reactive,
    ref,
    watch
} from 'vue';
import { useRoute } from 'vue-router';
import { debounce } from '@/utils/common';

const integralMap = [
    '100分',
    '80分',
    '60分',
    '50分',
    '48分',
    '45分',
    '42分',
    '39分',
    '36分',
    '33分',
    '30分',
    '27分',
    '24分',
    '21分',
    '18分',
    '15分',
    '12分',
    '9分',
    '6分',
    '3分',
    '1分'
];

const rankTypeList = [
    {
        name: '森澤專屬榜',
        type: constant.RankListTab.Star,
        requestType: 'joyuu',
        step: 0,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Star.vue')
            )
        )
    },
    {
        name: '推薦王榜',
        type: constant.RankListTab.Recommend,
        requestType: 'recommend',
        step: 1,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Recommend.vue')
            )
        )
    },
    {
        name: '儲值榜',
        type: constant.RankListTab.Recharge,
        requestType: 'recharge',
        step: 2,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Charge.vue')
            )
        )
    },
    {
        name: '幸運榜',
        type: constant.RankListTab.Lucky,
        requestType: 'lucky',
        step: 3,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Lucky.vue')
            )
        )
    },
    {
        name: '常勝榜',
        type: constant.RankListTab.Victories,
        requestType: 'victories',
        step: 4,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Winning.vue')
            )
        )
    },
    {
        name: '富豪榜',
        type: constant.RankListTab.Rich,
        requestType: 'rich',
        step: 5,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Rich.vue')
            )
        )
    }
];
const eventPhase = reactive([
    {
        step: 1,
        isLock: true,
        isExpired: false,
        name: '第一階段',
        startTime: '2025-07-01 00:00:00',
        endTime: '2025-07-14 23:59:59'
    },
    {
        step: 2,
        isLock: true,
        isExpired: false,
        startTime: '2025-07-15 00:00:00',
        endTime: '2025-07-31 23:59:59',
        name: '第二階段'
    },
    {
        step: 3,
        isLock: true,
        isExpired: false,
        name: '第三階段',
        startTime: '2025-08-01 00:00:00',
        endTime: '2025-08-14 23:59:59'
    },
    {
        step: 4,
        isLock: true,
        isExpired: false,
        name: '第四階段',
        startTime: '2025-08-15 00:00:00',
        endTime: '2025-08-31 23:59:59'
    },
    {
        step: 5,
        isLock: true,
        isExpired: false,
        name: '第五階段',
        startTime: '2025-09-01 00:00:00',
        endTime: '2025-09-14 23:59:59'
    },
    {
        step: 6,
        isLock: true,
        isExpired: false,
        name: '第六階段',
        startTime: '2025-09-14 00:00:00',
        endTime: '2025-09-30 23:59:59'
    }
]);

const newEventInfo = [
    {
        isLock: false,
        isExpired: false,
        startTime: '2025-08-14 00:00:00',
        endTime: '2025-09-20 23:59:59'
    }
];
const timer = ref(2);
const { reset, reminderTime, start } = useCountdown(timer.value);

const route = useRoute();
const tab = route.query.tab;
const activeTab = ref(tab ? Number(tab) : rankTypeList[0].step);

const currentRank = computed(() =>
    rankTypeList.find((item) => item.step === Number(activeTab.value))
);
const currentRankType = computed(() => currentRank.value.type);
const isMonday = ref(new Date().getDay() === 1);
const rankListData = ref([]);
const myRankData = ref([]);
const activeWeek = ref('本週');
const currentStep = ref(null);
const weekTimeSepc = ref(
    isMonday.value ? null : new Date(subDays(new Date(), 1))
); // 若activeTab為常勝榜或富豪榜時，需要抓取前一天的stepTimeSepc
const stepTimeSepc = ref(new Date());

const isButtonDisable = computed(() => reminderTime.value > 0);

provide('rankListData', rankListData);
provide('myRankData', myRankData);
provide('currentRankType', currentRankType);
provide('activeWeek', activeWeek);

const changeWeek = (type) => {
    if (activeWeek.value === type) return;
    activeWeek.value = type;
    if (activeWeek.value === '本週' && isMonday.value) {
        weekTimeSepc.value = null;
        return;
    }
    weekTimeSepc.value =
        activeWeek.value === '上週'
            ? getLastWeekSunday(new Date())
            : subDays(new Date(), 1);
};

const singleStepEventTimeSpace = (newEventInfo) => {
    let endTime;
    let now = new Date();
    let isStartYet =
        format(now, 'yyyyMMdd') >= format(newEventInfo.startTime, 'yyyyMMdd');
    console.log(isStartYet);
    if (isStartYet) {
        endTime =
            format(now, 'yyyyMMdd') === format(newEventInfo.endTime, 'yyyyMMdd')
                ? new Date(newEventInfo.endTime)
                : subDays(now, 1);
    } else {
        endTime = null;
    }
    stepTimeSepc.value = endTime;
};

const mutipleStepEventTimeSpace = () => {
    let endTime;
    const index = currentStep.value - 1;
    const isExpired = eventPhase[index].isExpired;
    // 賽段第一天顯示統計中
    // 賽段期間顯示前一天資料
    if (isExpired) {
        // 若活動過期後，該階段stepTimeSepc為該階段的endTime
        endTime = new Date(eventPhase[index].endTime);
    } else {
        // 若活動未過期，判斷目前是否為該階段的startTime。是，stepTimeSepc為當天日期，否，為當天日期減一天。
        endTime =
            format(new Date(), 'yyyyMMdd') ===
            format(eventPhase[index].startTime, 'yyyyMMdd')
                ? new Date(eventPhase[index].startTime)
                : subDays(new Date(), 1);
    }
    stepTimeSepc.value = endTime;
};

const getActivedEventStep = () => {
    let now = new Date();
    let targetStep = 0;
    eventPhase.forEach((step) => {
        let eventStart = new Date(step.startTime);
        if (now >= eventStart) {
            targetStep++;
        }
    });

    currentStep.value = targetStep;
};

const getTimeSpace = () => {
    activeTab.value === 0
        ? singleStepEventTimeSpace(newEventInfo[activeTab.value])
        : mutipleStepEventTimeSpace();
};

const getRankList = async (length = 20) => {
    showLoading();
    getTimeSpace();
    try {
        // 清空資料
        myRankData.value = [];
        rankListData.value = [];

        const timeSepc =
            currentRankType.value <= 2
                ? stepTimeSepc.value
                : weekTimeSepc.value;

        const result = await officialInfo({
            type: currentRank.value.requestType,
            time_spec: format(timeSepc, 'yyyyMMdd')
        });

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const { officialProfile, isLoggin } =
                storeToRefs(useUserInfoStore());

            if (!data) {
                return [];
            }

            const listData = Array.from({ length: length }, (_, index) => {
                const d = data?.[index];
                if (d) {
                    const [userId, seqId, name, vip, game] =
                        d.Member.split('|');
                    const rank = index + 1;
                    return {
                        rank,
                        userId,
                        seqId,
                        name,
                        vip,
                        game,
                        score: d.Score,
                        integral: integralMap[index],
                        isSelf: isLoggin.value
                            ? userId === officialProfile.value.userId
                            : false
                    };
                } else {
                    // 補空資料
                    return {
                        rank: index + 1,
                        userId: '-',
                        seqId: '-',
                        name: '-',
                        vip: '-',
                        game: '-',
                        score: '-',
                        integral: integralMap[index]
                    };
                }
            });

            rankListData.value = listData;

            // 找排行榜內 自己分數最高的資料
            const myHighestScoreData = rankListData.value.find(
                (d) => d.userId === officialProfile.value.userId
            );

            if (myHighestScoreData) {
                myRankData.value = {
                    rank: myHighestScoreData.rank,
                    game: myHighestScoreData.game,
                    score: myHighestScoreData.score,
                    integral: integralMap[myHighestScoreData.rank]
                };
            }

            // 有排行榜資料，但沒有自己的
            if (
                rankListData.value.length !== 0 &&
                myRankData.value.length === 0
            ) {
                myRankData.value = [
                    {
                        rank: '未上榜',
                        name: officialProfile.value.nickName,
                        score: '0分',
                        integral: '0分',
                        isSelf: true
                    }
                ];

                /** 推薦0 儲值1 幸運2 */
                if (currentRankType.value <= 2 && isLoggin.value) {
                    rankListData.value.push(...myRankData.value);
                }
            }
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const getListData = debounce(async () => {
    activeTab.value === 0 ? await getRankList(50) : await getRankList();
    reset(timer.value);
}, 100);
watch(() => [currentRank.value, weekTimeSepc.value], getListData);

watch(() => currentStep.value, getListData);

onMounted(async () => {
    start();
    getActivedEventStep();
    const params = new URLSearchParams();
    const tab = params.get('tab');
    if (tab) {
        activeTab.value = tab;
    }
});
</script>
<template>
    <section class="w-full lg:w-2/3 mx-auto pt-[200px]">
        <div class="w-full flex flex-col gap-y-2 my-6">
            <div
                class="text-2xl flex flex-col xl:flex-row justify-around gap-y-4 px-4 xl:gap-y-0"
            >
                <button
                    v-for="(rank, index) in rankTypeList"
                    :key="`rankBtnIndex__${index}`"
                    type="button"
                    :class="{
                        'bg-[#9b2c33] text-white': activeTab === rank.step,
                        'bg-[#d1ab7c] text-white':
                            activeTab !== rank.step && !rank.isLock,
                        'bg-[#4e151a] text-[#7F7C7B]': rank.isLock
                    }"
                    class="px-8 py-2 rounded-lg shadow-xl disabled:bg-gray-400"
                    :disabled="isButtonDisable && activeTab !== rank.step"
                    @click="activeTab = rank.step"
                >
                    {{ rank.name }}
                </button>
            </div>
            <template v-if="activeTab <= 2 && activeTab !== 0">
                <div class="mx-auto py-2">
                    <EventPharse
                        :pharse-list="eventPhase"
                        v-model="currentStep"
                    />
                </div>
            </template>
            <template v-else-if="activeTab === 0">
                <div class="my-2 flex justify-center gap-x-6">
                    <button
                        type="button"
                        class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl disabled:bg-gray-400 bg-[#9b2c33] cursor-default"
                    >
                        儲值階段(08/14 ~ 09/20)
                    </button>
                </div>
            </template>
            <template v-else>
                <div class="my-2 flex justify-center gap-x-6">
                    <button
                        type="button"
                        class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl disabled:bg-gray-400"
                        :class="[
                            activeWeek === '上週'
                                ? 'bg-[#9b2c33]'
                                : 'bg-[#d1ab7c]'
                        ]"
                        :disabled="isButtonDisable && activeWeek !== '上週'"
                        @click="changeWeek('上週')"
                    >
                        上週
                    </button>
                    <button
                        type="button"
                        class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl disabled:bg-gray-400"
                        :class="[
                            activeWeek === '本週'
                                ? 'bg-[#9b2c33]'
                                : 'bg-[#d1ab7c]'
                        ]"
                        :disabled="isButtonDisable && activeWeek !== '本週'"
                        @click="changeWeek('本週')"
                    >
                        本週
                    </button>
                </div>
            </template>
            <!-- 排行榜內容 -->
            <div v-if="currentRank">
                <component :is="currentRank.component" />
            </div>
        </div>
    </section>
</template>
