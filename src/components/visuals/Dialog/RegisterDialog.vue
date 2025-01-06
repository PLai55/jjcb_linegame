<script setup>
import { ref } from 'vue';
import BaseDialog from './BaseDialog.vue';
import ForgetPasswordDialog from './ForgetPasswordDialog.vue';

const isOpen = defineModel();
const forgetPasswordDialogOpen = ref(false);
const account = ref('');
const password = ref('');

const lineLogin = () => {
    const loginUrl = 'http://localhost:9986/api/v1/thirdparty/line/login';

    // 打開新視窗
    window.open(
        loginUrl, // 要打開的 URL
        '_blank' // 在新視窗中打開
    );
};
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <div class="text-2xl font-bold">請選擇登入方式</div>
        </template>
        <template #content>
            <ul
                class="flex flex-wrap justify-between mx-auto w-2/3 gap-y-4 px-8 py-4 items-center"
            >
                <li>
                    <button
                        class="flex items-center gap-x-4"
                        @click="lineLogin"
                    >
                        <img src="@/assets/images/official/line.png" alt="" />
                        <span class="text-xl text-gray-600">LINE</span>
                    </button>
                </li>
            </ul>
            <hr class="my-4" />

            <form action="" class="py-4">
                <p class="text-2xl font-bold">舊會員登入</p>

                <div
                    class="flex flex-col items-center justify-center py-4 gap-4"
                >
                    <div class="flex items-center gap-x-2">
                        <label class="text-lg" for="account">帳號</label>
                        <input
                            id="account"
                            type="text"
                            class="text-lg p-1.5 border border-gray-300 rounded-lg"
                            placeholder="請輸入帳號"
                            v-model="account"
                        />
                    </div>
                    <div
                        class="w-full flex justify-center items-center gap-x-2 relative"
                    >
                        <label class="text-lg whitespace-nowrap" for="password">
                            密碼
                        </label>
                        <input
                            id="password"
                            type="password"
                            class="text-lg p-1.5 border border-gray-300 rounded-lg"
                            placeholder="請輸入密碼"
                            v-model="password"
                        />
                        <a
                            class="absolute right-24 text-sm text-blue-500 whitespace-nowrap cursor-pointer"
                            @click="forgetPasswordDialogOpen = true"
                        >
                            忘記密碼
                        </a>
                    </div>
                </div>
                <button
                    type="button"
                    class="mt-2 px-6 py-4 bg-blue-500 text-white rounded-2xl text-2xl font-bold"
                >
                    會員登入
                </button>
            </form>
        </template>
    </BaseDialog>
    <ForgetPasswordDialog v-model="forgetPasswordDialogOpen" />
</template>
