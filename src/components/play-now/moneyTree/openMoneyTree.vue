<script setup>
import { moneyTreeInfo, moneyTreereceive } from '@/api/event';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import MoneyTree from './MoneyTree.vue';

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
        const result = await moneyTreereceive();
        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            console.log(data);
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
    <div class="relative h-16 w-16 p-1">
        <button
            class="bg-gradient-darkRed rounded-full flex flex-col items-center p-1"
            type="button"
            @click="isOpen = true"
        >
            <img
                class="w-full h-full"
                src="@/assets/images/play-now/icon-bottom-chat.png"
                alt=""
            />
            <span class="text-xs text-warmBeige">搖錢樹</span>
        </button>
        <div class="absolute -bottom-5 left-0">
            <span
                class="text-sm font-bold border-2 border-white rounded-xl p-0.5 bg-gradient-to-r from-gray-500 to-gray-300 text-red-500 [text-shadow:_0.5px_0.5px_0.5px_#ffa7a6,_1px_1px_1px_#ffa7a6]"
            >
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
