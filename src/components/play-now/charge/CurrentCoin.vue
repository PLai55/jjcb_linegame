<script setup>
import coinIcon from '@/assets/images/play-now/icon-coin-01.webp';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import { storeToRefs } from 'pinia';
import { computed, onMounted } from 'vue';

const { updateCoin } = useUserInfoStore();

const coin = computed(() => {
    const { officialProfile } = storeToRefs(useUserInfoStore());
    return officialProfile.value.amountPay;
});

onMounted(async () => {
    try {
        await updateCoin();
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
});
</script>

<template>
    <div
        class="current-coin-panel bg-[#d07196] absolute bottom-0 w-full h-32 p-4 rounded-3xl"
    >
        <div class="flex gap-1">
            <div class="w-[32px]">
                <img :src="coinIcon" class="h-full w-full object-contain" />
            </div>
            <div class="flex flex-col place-items-start leading-4">
                <div class="text-[#fff]">當前寶幣</div>
                <div class="coin-text">{{ formatWithCommas(coin, 2) }} 點</div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.current-coin-panel {
    box-shadow:
        inset -2px -2px 5px #8c4760,
        inset 2px 2px 5px #e1a2bb;
}
.coin-text {
    background-image: linear-gradient(to top, #e9ca66, #eee4bf);
    background-clip: text;
    color: transparent;
    font-weight: 900;
    filter: drop-shadow(1px 1px 0px #7f2e3d) drop-shadow(1px 1px 0px #7f2e3d);
}
</style>
