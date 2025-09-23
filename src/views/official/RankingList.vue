<script setup>
import { officialInfo } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import EventPharse from '@/components/official/event/EventPharse.vue';
import { useCountdown } from '@/composables/useCountdown';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { getLastWeekSunday } from '@/utils/time';
import { format, subDays } from 'date-fns';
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
        name: '幸運榜',
        type: constant.RankListTab.Lucky,
        requestType: 'winner',
        step: 1,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/winner.vue')
            )
        )
    },
    {
        name: '常勝榜',
        type: constant.RankListTab.Victories,
        requestType: 'victories',
        step: 2,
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
        step: 3,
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
        startTime: '2025-09-15 00:00:00',
        endTime: '2025-09-30 23:59:59'
    }
]);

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

const getRankList = async (length = 20) => {
    showLoading();
    try {
        // 清空資料
        myRankData.value = [];
        rankListData.value = [];
        const timeSepc = weekTimeSepc.value;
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
    await getRankList();
    reset(timer.value);
}, 100);
watch(() => weekTimeSepc.value, getListData);
watch(
    () => currentRank.value,
    () => {
        activeWeek.value = '本週';
        getListData();
    }
);

onMounted(async () => {
    getListData();
    start();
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
                class="w-full text-2xl flex justify-center gap-4 px-4 xl:gap-y-0 max-[480px]:flex-col"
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
                    class="px-8 py-2 rounded-lg shadow-xl disabled:bg-gray-400 w-1/2 sm:w-auto max-[480px]:w-full"
                    :disabled="isButtonDisable && activeTab !== rank.step"
                    @click="activeTab = rank.step"
                >
                    {{ rank.name }}
                </button>
            </div>
            <div class="my-2 flex justify-center gap-x-6">
                <button
                    type="button"
                    class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl disabled:bg-gray-400"
                    :class="[
                        activeWeek === '上週' ? 'bg-[#9b2c33]' : 'bg-[#d1ab7c]'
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
                        activeWeek === '本週' ? 'bg-[#9b2c33]' : 'bg-[#d1ab7c]'
                    ]"
                    :disabled="isButtonDisable && activeWeek !== '本週'"
                    @click="changeWeek('本週')"
                >
                    本週
                </button>
            </div>
            <!-- 排行榜內容 -->
            <div v-if="currentRank">
                <component :is="currentRank.component" />
            </div>
        </div>
    </section>
</template>
