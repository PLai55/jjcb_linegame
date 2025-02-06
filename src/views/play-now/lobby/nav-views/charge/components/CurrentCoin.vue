<script setup>
import { computed, onMounted, ref } from 'vue';
import coinIcon from '@/assets/images/play-now/icon-coin-01.png';
import { requestGameMoneyBack } from '@/api/member/wallet/requestGameMoneyBack';
import { myMoney } from '@/api/member/wallet/myMoney';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { formatWithCommas } from '@/utils/common';

const authStore = useAuthStore();
const token = authStore.token;
const { updateUserInformation } = useUserInfoStore();

const coin = computed(() => {
    const { officialProfile } = storeToRefs(useUserInfoStore());
    return officialProfile.value.amountPay;
});
const money = ref(0);

const getMoneyBackFirst = async () => {
    try {
        await requestGameMoneyBack(token);
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

const getMyMoney = async () => {
    try {
        const response = await myMoney(token);
        // console.log('myMoney API response:', response);

        if (response.status === 'ok') {
            money.value = response.data.money;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(async () => {
    try {
        await updateUserInformation();
        // await getMoneyBackFirst();
        // await getMyMoney();
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
});
</script>

<template>
    <div
        class="current-coin-panel bg-[#d07196] absolute bottom-0 w-full h-36 p-4 rounded-3xl"
    >
        <div class="flex gap-1">
            <div class="w-[32px]">
                <img :src="coinIcon" class="h-full w-full object-contain" />
            </div>
            <div class="flex flex-col place-items-start leading-4">
                <div class="text-[#fff]">當前寶幣</div>
                <div class="coin-text">{{  formatWithCommas(coin, 0) }} 點</div>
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
