<script setup>
import { defineAsyncComponent, ref } from 'vue';
import { useRouter } from 'vue-router';
import AuthForm from '@/components/combo/AuthForm';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { login } from '@/api/auth/login';
import { useAuthStore } from '@/stores/useAuthStore';
import { BGMPlay } from '@/utils/bgmManager';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const props = defineProps({
    openPopup: Function
});

const userInfoStore = useUserInfoStore();
const authStore = useAuthStore();
const router = useRouter();
const account = defineModel('account');
const password = defineModel('password');

const loginFetch = async () => {
    console.log('account:', account.value);
    console.log('password:', password.value);
    try {
        const response = await login(account.value, password.value);
        console.log('login API Response: ', response);

        if (response.status === 'ok') {
            // 在按鈕點擊事件中播放背景音樂
            BGMPlay();

            // token.value = response.data.token;
            authStore.setToken(response.data.token);
            router.push('/play-now/lobby');
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

// Demo 用的，直接登入，正式版本要關閉
const directLogin = async (test) => {
    try {
        // 直接寫死，使用 Nash 的測試用帳密
        let account = test === 1 ? 'nashtest0000001' : 'sybil123';
        const response = await login(account, '1234qweR');
        if (response.status === 'ok') {
            // 播放背景音樂
            // BGMPlay();

            // 設置 token & userInfo
            authStore.setToken(response.data.token);
            userInfoStore.setUserId(response.data.memberID);

            // 導航到大廳
            router.push('/play-now/lobby');
        }
    } catch (error) {
        console.error('Login failed:', error);
    }
};

const gotoForgotPassword = () => {
    props.openPopup(
        defineAsyncComponent(
            () => import('@/views/play-now/login/ForgotPassword.vue')
        )
    );
};

const gotoDeleteAccount = () => {
    props.openPopup(
        defineAsyncComponent(
            () => import('@/views/play-now/login/DeleteAccount.vue')
        )
    );
};
</script>

<template>
    <div
        class="w-full h-fit mt-[150px] mb-[24px] px-[48px] flex flex-col justify-center gap-[24px]"
    >
        <div class="text-[#fff] text-[18px] font-bold h-10">
            金金財寶帳號驗證
        </div>
        <div>
            <input
                type="text"
                placeholder="請輸入帳號"
                v-model="account"
                class="mb-[24px]"
            />
            <input
                type="password"
                placeholder="請輸入密碼"
                v-model="password"
            />
        </div>
        <GenericBtn
            :size="`small`"
            :text="`驗證`"
            :color="`green`"
            :btnFn="
                () => {
                    loginFetch();
                }
            "
            class="mt-[24px] mb-[28px]"
        />
        <div
            class="flex justify-between text-[#fff] underline underline-offset-4"
        >
            <a class="hover:cursor-pointer" @click="gotoForgotPassword">
                <div>忘記帳號密碼</div>
            </a>
            <a class="hover:cursor-pointer" @click="gotoDeleteAccount">
                <div>放棄帳號密碼</div>
            </a>
        </div>
    </div>
</template>

<style scoped>
input {
    flex: 1 1 60%;
    background-color: #522b33;
    border-radius: 5px;
    padding: 10px 20px;
    color: #fff;
    width: 100%;
    outline: 1px solid #80496a;
    text-align: center;
    &::placeholder {
        color: #a87286;
    }
}
</style>
