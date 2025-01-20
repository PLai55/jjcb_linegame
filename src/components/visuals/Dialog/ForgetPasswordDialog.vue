<script setup>
import BaseDialog from './BaseDialog.vue';

const isOpen = defineModel();
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <div class="text-xl font-bold text-center">忘記密碼</div>
        </template>
        <template #content>
            <div class="flex flex-col items-center gap-y-4">
                <img src="@/assets/images/official/line-official.png" alt="" />
                <a
                    class="px-10 py-2 text-white bg-green-600 shadow-xl rounded-lg"
                    href="https://lin.ee/kotW071"
                    target="_blank"
                >
                    聯繫客服
                </a>
                <div class="text-sm text-customRed">
                    <p>請掃描上述QR Code 加入官方LINE</p>
                    <p>或點擊聯繫客服! 將有專人為您服務</p>
                </div>
            </div>
        </template>
    </BaseDialog>
</template>
