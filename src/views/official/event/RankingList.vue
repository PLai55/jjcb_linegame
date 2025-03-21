<script setup>
import EventPharse from '@/components/event/EventPharse.vue';
import { computed, defineAsyncComponent, markRaw, ref } from 'vue';

const rankTypeList = [
    {
        name: '常勝排行榜',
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

const currentRankType = computed(
    () => rankTypeList[activePhase.value].component
);
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col my-6">
            <EventPharse :pharse-list="rankTypeList" v-model="activePhase" />
            <!-- 排行榜內容 -->
            <div class="mt-10">
                <component :is="currentRankType" />
            </div>
        </div>
    </section>
</template>
