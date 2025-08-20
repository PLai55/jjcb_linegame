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
        class="current-coin-panel absolute bottom-[-10px] w-[90%] mx-auto h-[8.5rem] p-4 rounded-t-[18px] rounded-b-none left-[50%] translate-x-[-50%]"
    >
        <div class="flex gap-1">
            <div class="w-[20px]">
                <img :src="coinIcon" class="object-contain items-start" />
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
    background-image: linear-gradient(to bottom, #b89682, #835f49);
}
.coin-text {
    color: #fffbbf;
    font-weight: 900;
}
</style>
