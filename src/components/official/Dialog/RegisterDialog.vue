<script setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import BaseDialog from './BaseDialog.vue';
import { lineAuth } from '@/api/account';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import TelegramLoginWidget from '@/components/data-entry/buttons/TelegramLoginWidget.vue';

const isOpen = defineModel();
const uStore = useUserInfoStore();
const isTGLogin = ref(false);

watch(
    () => uStore.isLoggin,
    (newVal) => {
        if (newVal) {
            isTGLogin.value = false;
        }
    }
);
const openWidget = () => {
    localStorage.setItem('isplaynow', 'false');
    isOpen.value = false;
    isTGLogin.value = !isTGLogin.value;
};
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <div class="text-2xl text-center font-bold">請選擇登入方式</div>
        </template>
        <template #content>
            <ul
                class="flex flex-wrap justify-center gap-6 px-8 py-4 items-center max-[540px]:justify-start"
            >
                <li>
                    <button class="flex items-center gap-x-4" @click="lineAuth">
                        <img src="@/assets/images/official/line.png" alt="" />
                        <span class="text-xl text-gray-600">LINE</span>
                    </button>
                </li>
                <li>
                    <button
                        class="relative flex gap-x-4 w-full z-0 cursor-pointer"
                        @click="openWidget"
                    >
                        <img
                            src="@/assets/images/official/tg.webp"
                            alt="telegram login icon"
                        />
                        <span class="self-center text-xl text-gray-600">
                            Telegram
                        </span>
                    </button>
                </li>
            </ul>
        </template>
    </BaseDialog>

    <!-- Telegram Login Dialog -->
    <BaseDialog v-model="isTGLogin">
        <template #title>
            <div class="text-xl text-center font-bold">Telegram登入</div>
        </template>
        <template #content>
            <TelegramLoginWidget />
        </template>
    </BaseDialog>
</template>
