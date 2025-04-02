<script setup>
import { officialInfo } from '@/api/leaderboard';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import EventPharse from '@/components/official/event/EventPharse.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { getLastWeekSunday } from '@/utils/time';
import { format } from 'date-fns';
import {
    computed,
    defineAsyncComponent,
    markRaw,
    provide,
    ref,
    watch
} from 'vue';

const rankTypeList = [
    {
        name: '常勝排行榜',
        type: constant.RankListTab.Winning,
        requestType: 'victories',
        step: 0,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Winning.vue')
            )
        )
    },
    {
        name: '大贏家排行榜',
        type: constant.RankListTab.BigWinner,
        requestType: 'winner',
        step: 1,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/BigWinner.vue')
            )
        )
    },
    {
        name: '富豪排行榜',
        type: constant.RankListTab.Rich,
        requestType: 'rich',
        step: 2,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Rich.vue')
            )
        )
    }
];

const activePhase = ref(rankTypeList[0].step);
const currentRank = computed(() => rankTypeList[activePhase.value]);
const currentRankType = computed(() => currentRank.value.type);

const rankListData = ref([]);
const myRankData = ref([]);
const activeWeek = ref('本週');
const timeSepc = ref(new Date());

provide('rankListData', rankListData);
provide('myRankData', myRankData);
provide('currentRankType', currentRankType);
provide('activeWeek', activeWeek);

function changeWeek(type = '本週') {
    if (type === '上週') {
        timeSepc.value = getLastWeekSunday(timeSepc.value);
        activeWeek.value = '上週';
    } else {
        timeSepc.value = new Date();
        activeWeek.value = '本週';
    }
}

async function getRankList() {
    showLoading();
    try {
        // 清空自己的資料
        myRankData.value = [];
        const formatTime = format(timeSepc.value, 'yyyyMMdd');

        const result = await officialInfo({
            type: currentRank.value.requestType,
            time_spec: formatTime
        });

        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            const { officialProfile } = useUserInfoStore();

            const listData =
                data?.map((d, index) => {
                    const [userId, seqId, name, vip, game] =
                        d.Member.split('|');
                    const rank = index + 1;

                    // 如果有自己的資料 表示有上榜
                    if (
                        officialProfile.vip >= 2 &&
                        userId === officialProfile.userId
                    ) {
                        myRankData.value = [
                            {
                                rank,
                                game,
                                score: d.Score
                            }
                        ];
                    }

                    return {
                        rank,
                        userId,
                        seqId,
                        name,
                        vip,
                        game,
                        score: d.Score
                    };
                }) || [];

            rankListData.value = listData;

            // 有排行榜資料，但沒有自己的
            if (
                rankListData.value.length !== 0 &&
                myRankData.value.length === 0
            ) {
                myRankData.value = [
                    {
                        rank: officialProfile.vip < 2 ? '資格不符合' : '未上榜',
                        score: '-'
                    }
                ];
            }
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

watch(
    () => [currentRank.value, timeSepc.value],
    async () => {
        await getRankList();
    },
    { immediate: true }
);
</script>
<template>
    <section class="w-full lg:w-2/3 mx-auto pt-[200px]">
        <div class="w-full flex flex-col gap-y-2 my-6">
            <EventPharse
                :pharse-list="rankTypeList"
                :is-time-range-event="false"
                v-model="activePhase"
            />
            <div class="my-2 flex justify-center gap-x-6">
                <button
                    type="button"
                    class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl"
                    :class="[
                        activeWeek === '上週'
                            ? 'bg-royalPurple'
                            : 'bg-neutral-500'
                    ]"
                    @click="changeWeek('上週')"
                >
                    上週
                </button>
                <button
                    type="button"
                    class="w-fit px-6 py-2 text-white text-xl rounded-xl shadow-xl"
                    :class="[
                        activeWeek === '本週'
                            ? 'bg-royalPurple'
                            : 'bg-neutral-500'
                    ]"
                    @click="changeWeek()"
                >
                    本週
                </button>
            </div>
            <!-- 排行榜內容 -->
            <div>
                <component :is="currentRank.component" />
            </div>
        </div>
    </section>
</template>
