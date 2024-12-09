<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AuthForm from '@/components/combo/AuthForm';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { login } from '@/api/auth/login';
import { useAuthStore } from '@/stores/useAuthStore';
import { BGMPlay } from '@/utils/bgmManager';

const authStore = useAuthStore();
const router = useRouter();
const account = ref('');
const password = ref('');

// watchEffect(() => {
//     console.log('Account:', account.value);
//     console.log('Password:', password.value);
// });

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
</script>

<template>
    <div class="w-full h-fit mt-[48px] mb-[24px] px-[48px]">
        <AuthForm v-model:account="account" v-model:password="password" />

        <GenericBtn
            :size="`small`"
            :text="`登入`"
            :color="`green`"
            :btnFn="loginFetch"
            class="mt-[24px] mb-[28px]"
        />
    </div>
</template>
