<script setup>
import BaseDialog from './BaseDialog.vue';
import { lineAuth, TelegramAuth } from '@/api/account';

const isOpen = defineModel();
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
                    <!-- <button
                        class="relative flex gap-x-4 w-full z-0 cursor-pointer"
                        @click="TelegramAuth"
                    >
                        <img
                            src="@/assets/images/official/tg.webp"
                            alt="telegram login icon"
                        />
                        <span class="self-center text-xl text-gray-600">
                            Telegram
                        </span>
                    </button> -->
                </li>
            </ul>
        </template>
    </BaseDialog>
</template>
