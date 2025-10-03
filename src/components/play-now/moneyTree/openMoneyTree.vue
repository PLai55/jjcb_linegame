<script setup>
import { moneyTreeInfo, moneyTreeReceive } from '@/api/event';
import { useCountdown } from '@/composables/useCountdown';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { onMounted } from 'vue';
import MoneyTree from './MoneyTree.vue';
import { setSeconds } from 'date-fns';
import { isSoundsOpen, menuBtnSound, setSound } from '@/utils/soundsManager';

const { updateCoin } = useUserInfoStore();
const { reminderTime, formatTime, reset } = useCountdown();
const { openPopup, openReceivePopup, closePopup } = useDynamicPopup();

async function getMoneyTreeInfo() {
    try {
        const result = await moneyTreeInfo();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            reminderTime.value = data.next_receive_sec;

            reset(reminderTime.value);
        }
    } catch (error) {
        console.error(error);
    }
}

async function receiveMoney() {
    try {
        const result = await moneyTreeReceive();
        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const { next_receive_sec, add_amount_free, add_amount_pay } = data;

            const attached = [
                {
                    amount_free: add_amount_free,
                    amount_pay: add_amount_pay
                }
            ];
            openReceivePopup(attached).then(async () => {
                await updateCoin();
                reminderTime.value = next_receive_sec;
                reset(reminderTime.value);
                closePopup();
            });
        }
    } catch (error) {
        console.error(error);
    }
}

function openMoneyTree() {
    setSound(menuBtnSound, isSoundsOpen);
    openPopup(MoneyTree, {
        reminderTime: reminderTime.value,
        onReceive: () => receiveMoney()
    });
}

onMounted(async () => {
    await getMoneyTreeInfo();
});
</script>
<template>
    <div class="relative h-16 w-16">
        <img
            class="w-full h-full cursor-pointer"
            src="@/assets/images/play-now/event/money-tree.webp"
            alt=""
            @click="openMoneyTree"
        />
        <div
            class="absolute -bottom-2.5 px-1"
            :class="[
                reminderTime <= 0
                    ? 'bg-receive text-white left-2'
                    : 'bg-countdown text-red-500 -left-1'
            ]"
        >
            <span class="text-sm font-bold">
                {{ reminderTime <= 0 ? '可領取' : formatTime }}
            </span>
        </div>
    </div>
</template>
<style scoped>
.bg-countdown {
    background-image: url('@/assets/images/play-now/event/countdown-bg.webp');
    background-size: 100% 100%;
}

.bg-receive {
    background-image: url('@/assets/images/play-now/event/receive-bg.webp');
    background-size: 100% 100%;
}
</style>
