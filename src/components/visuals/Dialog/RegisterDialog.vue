<script setup>
import { ref } from 'vue';
import BaseDialog from './BaseDialog.vue';
import ForgetPasswordDialog from './ForgetPasswordDialog.vue';
import { lineAuth } from '@/api/login/line';

const isOpen = defineModel();
const forgetPasswordDialogOpen = ref(false);
const account = ref('');
const password = ref('');
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <div class="text-2xl text-center font-bold">請選擇登入方式</div>
        </template>
        <template #content>
            <ul
                class="flex flex-wrap justify-center mx-auto gap-y-4 px-8 py-4 items-center"
            >
                <li>
                    <button class="flex items-center gap-x-4" @click="lineAuth">
                        <img src="@/assets/images/official/line.png" alt="" />
                        <span class="text-xl text-gray-600">LINE</span>
                    </button>
                </li>
            </ul>
            <hr class="my-4" />

            <!-- <form action="" class="py-4">
                <p class="text-2xl font-bold text-center">舊會員登入</p>

                <div
                    class="flex flex-col items-center justify-center py-4 gap-4"
                >
                    <div class="flex flex-col xs:flex-row items-center gap-x-2">
                        <label class="text-lg" for="account">帳號</label>
                        <input
                            id="account"
                            type="text"
                            class="text-lg p-1.5 border border-gray-300 rounded-lg"
                            placeholder="請輸入帳號"
                            autocomplete="username"
                            v-model="account"
                        />
                    </div>
                    <div
                        class="w-full flex flex-col xs:flex-row justify-center items-center gap-2 xs:pl-16"
                    >
                        <label class="text-lg whitespace-nowrap" for="password">
                            密碼
                        </label>
                        <input
                            id="password"
                            type="password"
                            class="text-lg p-1.5 border border-gray-300 rounded-lg"
                            placeholder="請輸入密碼"
                            autocomplete="current-password"
                            v-model="password"
                        />
                        <a
                            class="text-sm text-blue-500 whitespace-nowrap cursor-pointer"
                            @click="forgetPasswordDialogOpen = true"
                        >
                            忘記密碼
                        </a>
                    </div>
                </div>
                <div class="text-center">
                    <button
                        type="button"
                        class="mt-2 px-6 py-4 bg-blue-500 text-white rounded-2xl text-2xl font-bold"
                    >
                        會員登入
                    </button>
                </div>
            </form> -->
        </template>
    </BaseDialog>
    <ForgetPasswordDialog v-model="forgetPasswordDialogOpen" />
</template>
