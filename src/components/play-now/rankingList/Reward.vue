<script setup>
import { useAvatar } from '@/composables/useAvatar';
import constant from '@/utils/constant';
import { computed } from 'vue';

const { getAvatar } = useAvatar();
const props = defineProps({
    activeTabProp: Number
});

const isWinningList = computed(
    () => props.activeTabProp === constant.RankListTab.Winning
);
</script>

<template>
    <div class="my-2">
        <div class="text-left text-black text-shadow-white">排名獎勵</div>
        <ul class="w-full flex flex-col gap-y-4 px-2 overflow-x-auto">
            <li class="flex justify-between items-center text-white">
                <img class="w-8 h-8" :src="getAvatar()" alt="" />
                <span>第一名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.png"
                    alt=""
                    class="w-10 h-10"
                />
                <span v-if="isWinningList">200,000</span>
                <span v-else>最大贏分 x 10%</span>
            </li>
            <li class="flex justify-between items-center text-white">
                <img class="w-8 h-8" :src="getAvatar()" alt="" />
                <span>第二名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.png"
                    alt=""
                    class="w-10 h-10"
                />
                <span v-if="isWinningList">200,000</span>
                <span v-else>最大贏分 x 8%</span>
            </li>
            <li class="flex justify-between items-center text-white">
                <img class="w-8 h-8" :src="getAvatar()" alt="" />
                <span>第三名</span>
                <img
                    src="@/assets/images/play-now/icon-coin-01.png"
                    alt=""
                    class="w-10 h-10"
                />
                <span v-if="isWinningList">200,000</span>
                <span v-else>最大贏分 x 6%</span>
            </li>
            <li v-if="!isWinningList" class="text-white">
                獎勵至小數點第二位，如有餘數無條件進位。
            </li>
        </ul>
    </div>
</template>
