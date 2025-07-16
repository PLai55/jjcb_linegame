<script setup>
import { ref } from 'vue';
import BaseDialog from './BaseDialog.vue';
import { lineAuth } from '@/api/account';
import { useTelegramLogin } from '@/api/useTelegramLogin.js';
const { loadTelegramWidget } = useTelegramLogin('jjcbdev9453');

const isOpen = defineModel();
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <div class="text-2xl text-center font-bold">請選擇登入方式</div>
        </template>
        <template #content>
            <ul
                class="flex flex-wrap justify-center gap-6 px-8 py-4 items-center"
            >
                <li>
                    <button class="flex items-center gap-x-4" @click="lineAuth">
                        <img src="@/assets/images/official/line.png" alt="" />
                        <span class="text-xl text-gray-600">LINE</span>
                    </button>
                </li>
                <li>
                    <TelegramLoginWidget />
                    <button
                        class="flex items-center gap-x-4"
                        @click="loadTelegramWidget"
                    >
                        <img src="@/assets/images/official/tg.webp" alt="" />
                        <span class="text-xl text-gray-600">Telegram</span>
                    </button>
                </li>
            </ul>
        </template>
    </BaseDialog>
</template>
