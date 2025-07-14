<script setup>
import { computed } from 'vue';

const props = defineProps({
    activeTabProp: Number
});

const officialUrl = import.meta.env.VITE_OFFICIAL_URL;

const isWinningList = computed(() => props.activeTabProp === 0);
</script>

<template>
    <div v-if="isWinningList" class="my-2">
        <div class="text-left text-black text-shadow-white">排名獎勵</div>
        <ul class="w-4/5 mx-auto flex flex-col gap-y-4 p-1 overflow-x-auto">
            <li class="flex justify-between items-center text-white">
                <img
                    class="w-8 h-8"
                    src="@/assets/images/play-now/icon_top1.webp"
                    alt=""
                />
                <span>第一名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    alt=""
                    class="w-8 h-8"
                />
                <span class="w-1/3 text-right" v-if="isWinningList">
                    200,000
                </span>
            </li>
            <li class="flex justify-between items-center text-white">
                <img
                    class="w-8 h-8"
                    src="@/assets/images/play-now/icon_top2.webp"
                    alt=""
                />
                <span>第二名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    alt=""
                    class="w-8 h-8"
                />
                <span class="w-1/3 text-right" v-if="isWinningList">
                    100,000
                </span>
            </li>
            <li class="flex justify-between items-center text-white">
                <img
                    class="w-8 h-8"
                    src="@/assets/images/play-now/icon_top3.webp"
                    alt=""
                />
                <span>第三名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    alt=""
                    class="w-8 h-8"
                />
                <span class="w-1/3 text-right" v-if="isWinningList">
                    50,000
                </span>
            </li>
        </ul>
        <p v-if="!isWinningList" class="text-white">
            獎勵至小數點第二位，如有餘數無條件進位。
        </p>
    </div>
    <div v-else class="text-white mt-4">
        <div class="text-left text-black text-shadow-white">排名獎勵</div>
        【詳情請至
        <a
            :href="`${officialUrl}/ranking-list?tab=2`"
            target="_blank"
            class="text-indigo-500 underline"
        >
            官網
        </a>
        】
    </div>
</template>
