<script setup>
import { moneyTreeInfo, moneyTreeReceive } from '@/api/event';
import { showReceivePopup } from '@/composables/useReceivePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import MoneyTree from './MoneyTree.vue';

const { updateCoin } = useUserInfoStore();
const isOpen = ref(false);
const reminderTime = ref(null);
const formattedTime = computed(() => {
    if (reminderTime.value <= 0) return '可領取';

    const hours = Math.floor(reminderTime.value / 3600);
    const minutes = Math.floor((reminderTime.value % 3600) / 60);
    const seconds = reminderTime.value % 60;

    const date = new Date(0);
    date.setHours(hours, minutes, seconds, 0);
    return format(date, 'HH:mm:ss');
});

async function getMoneyTreeInfo() {
    try {
        const result = await moneyTreeInfo();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            reminderTime.value = data.next_receive_sec;

            updateCountdown();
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
            showReceivePopup(attached).then(async () => {
                reminderTime.value = next_receive_sec;
                updateCountdown();
                await updateCoin();
                isOpen.value = false;
            });
        }
    } catch (error) {
        console.error(error);
    }
}

let timer = null;
function updateCountdown() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
        if (reminderTime.value > 0) {
            reminderTime.value--;
        } else {
            clearInterval(timer);
        }
    }, 1000);
}

onMounted(async () => {
    await getMoneyTreeInfo();
});

onUnmounted(() => {
    clearInterval(timer);
});
</script>
<template>
    <div class="relative h-16 w-16">
        <img
            class="w-full h-full cursor-pointer"
            src="@/assets/images/play-now/event/money-tree.png"
            alt=""
            @click="isOpen = true"
        />
        <div
            class="absolute -bottom-2.5 -left-1 px-1"
            :class="[
                formattedTime === '可領取'
                    ? 'bg-receive text-white'
                    : 'bg-countdown text-red-500'
            ]"
        >
            <span class="text-sm font-bold">
                {{ formattedTime }}
            </span>
        </div>
    </div>

    <MoneyTree
        v-model="isOpen"
        :reminder-time="formattedTime"
        @receive="receiveMoney"
    />
</template>
<style scoped>
.bg-countdown {
    background-image: url('@/assets/images/play-now/event/countdown-bg.png');
    background-size: 100% 100%;
}

.bg-receive {
    background-image: url('@/assets/images/play-now/event/receive-bg.png');
    background-size: 100% 100%;
}
</style>
