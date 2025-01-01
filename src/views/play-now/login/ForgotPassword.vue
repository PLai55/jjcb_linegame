<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AuthForm from '@/components/combo/AuthForm';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { login } from '@/api/auth/login';
import { useAuthStore } from '@/stores/useAuthStore';
import { BGMPlay } from '@/utils/bgmManager';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import ServiceIcon from '@/assets/images/play-now/icon-login-service.png';

const userInfoStore = useUserInfoStore();
const authStore = useAuthStore();
const router = useRouter();
const phoneRegion = defineModel('phoneRegion');
const phoneNumber = defineModel('phoneNumber');
const account = defineModel('account');

const loginFetch = async () => {
    try {
        const response = await login(account.value, password.value);
        // console.log('login API Response: ', response);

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

const submit = () => {
    console.log('submit', phoneRegion, phoneNumber, account);
};

const contactService = () => {
    console.log('contactService');
};
</script>

<template>
    <div
        class="w-full h-fit mt-[150px] mb-[24px] px-[48px] flex flex-col justify-center gap-[24px]"
    >
        <div class="text-[#fff] text-[18px] font-bold h-5">忘記帳號/密碼</div>
        <p class="text-[#fff] text-[16px] h-fit w-full m-auto text-center">
            為保護玩家帳號資料安全及帳號使用的權力,忘記密碼功能僅提供已綁定手機號碼的玩家。請填寫下列資料系統將傳送新密碼至您的手機。
        </p>

        <div class="flex flex-row gap-2">
            <input
                type="text"
                placeholder="台灣(+886)"
                v-model="phoneRegion"
                class="basis-[120px]"
            />
            <input
                type="text"
                placeholder="請輸入手機號碼"
                v-model="phoneNumber"
                class="flex-1"
            />
        </div>

        <div class="flex flex-row gap-2">
            <input
                type="text"
                placeholder="請輸入帳號"
                v-model="account"
                class="flex-1"
            />
        </div>
        <GenericBtn
            :size="'small'"
            :color="'green'"
            :text="'送出'"
            :btnFn="submit"
            class=""
        />
        <div
            @click="contactService"
            class="flex w-full justify-end flex-row gap-2 text-[#fff] underline hover:cursor-pointer"
        >
            聯絡客服
            <img class="h-[20px]" :src="ServiceIcon" alt="service icon" />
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
