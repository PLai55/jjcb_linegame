<script setup>
import { officialInfo } from '@/api/leaderboard';
import EventPharse from '@/components/event/EventPharse.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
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
        type: 'lucky',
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
        type: 'winner',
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
        type: 'rich',
        step: 2,
        isLock: false,
        component: markRaw(
            defineAsyncComponent(
                () => import('@/components/official/ranking/Rich.vue')
            )
        )
    }
];

const activePhase = ref(rankTypeList[2].step);
const currentRankType = computed(() => rankTypeList[activePhase.value]);

const rankListData = ref([]);
const myRankData = ref([]);
provide('rankListData', rankListData);
provide('myRankData', myRankData);
async function getRankList() {
    try {
        showLoading();
        // 清空自己的資料
        myRankData.value = [];

        const today = format(new Date(), 'yyyyMMdd');

        const result = await officialInfo({
            type: currentRankType.value.type,
            time_spec: today
        });

        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            const { officialProfile } = useUserInfoStore();

            const listData = data?.map((d) => {
                const [userId, seqId, name] = d.Member.split('|');

                // 如果有自己的資料 表示有上榜
                if (userId === officialProfile.userId) {
                    myRankData.value = [
                        {
                            name,
                            score: d.Score
                        }
                    ];
                }

                return {
                    userId,
                    seqId,
                    name,
                    score: d.Score
                };
            });

            rankListData.value = listData;

            // 有排行榜資料，但沒有自己的
            if (
                rankListData.value.length !== 0 &&
                myRankData.value.length === 0
            ) {
                myRankData.value = [
                    {
                        name: '未上榜',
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
    () => currentRankType.value,
    async () => {
        await getRankList();
    },
    { immediate: true }
);
</script>
<template>
    <section class="w-full lg:w-2/3 mx-auto pt-[200px]">
        <div class="w-full flex flex-col my-6">
            <EventPharse
                :pharse-list="rankTypeList"
                :is-time-range-event="false"
                v-model="activePhase"
            />
            <!-- 排行榜內容 -->
            <div class="mt-10">
                <component :is="currentRankType.component" />
            </div>
        </div>
    </section>
</template>
