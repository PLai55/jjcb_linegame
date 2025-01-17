<script setup>
import { ref, provide, shallowRef, defineAsyncComponent, onMounted } from 'vue';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import LoginBtn from '@/components/data-entry/buttons/LoginBtn';
import slogan_01 from '@/assets/images/official/slogan_01.png';
import logo from '@/assets/images/logo.png';

import {
    MessageCircle,
    CircleUserRound,
    MessageCircleMore,
    Headset
} from 'lucide-vue-next';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { useRouter } from 'vue-router';
import { getLineLoginUrl } from '@/api/auth/line/getLineLoginUrl';
import { lineCallback } from '@/api/auth/line/lineCallback';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import liff from '@line/liff';
import LineIcon from './login/LineIcon.vue';
import { useLoading } from '@/vue-hooks/useLoading';
import LoadingBg from '@/components/feedback/LoadingBg';
import { lineLogin as v1LineLoign } from '@/api/v1/auth/lineLogin';
import { lineAuth } from '@/api/login/line';

const { isLoaded, setLoaded } = useLoading('lineLogin');
const isLoading = ref(false);

const isTest = ref(true);

// Demo用的，直接登入
import { login } from '@/api/auth/login';
import { BGMPlay } from '@/utils/bgmManager';
import PopupBox from '@/components/feedback/PopupBox.vue';

const lineBtnInAnimate = ref(false);
const accountBtnInAnimate = ref(false);

const authStore = useAuthStore();
const uStore = useUserInfoStore();
const router = useRouter();
const showAdultAlert = ref(null);
const currentTitle = ref(null);
const currentContent = shallowRef(null);
const showAccountLogin = ref(null);

const { data: isAdult } = useLocalStorage('is_adult', null);

const openAdultAlert = () => {
    showAdultAlert.value = true;
    currentTitle.value = '溫馨提醒';
    currentContent.value = defineAsyncComponent(
        () => import('./login/AdultAlert.vue')
    );
};

const closeAdultAlert = () => {
    showAdultAlert.value = false;
    currentTitle.value = null;
    currentContent.value = null;
};

provide('closeAdultAlert', closeAdultAlert);

/* ****@tag-dev**** */
const testLoing = async () => {
    //測試登入到
    try {
        const response = await v1LineLoign();
        console.log('getLineLogin API Response', response.data);
        uStore.setOfficialProfile(response.data);
        uStore.isLoggin = true;
        alert('login id:' + response.data.seq_user_id);
        router.push('/play-now/lobby_test');
    } catch (error) {
        alert('ERROR!');
        console.error('Fetching API Error:', error);
    }
};
/* ****@tag-dev**** */

const loginForPlay = async () => {
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            // 設置 sessionStorage， beforeEach允許進入
            sessionStorage.setItem('isLoggingIn', 'true');

            await lineAuth();
            return;
        }

        router.push('/play-now/lobby_test');
    } catch (err) {
        console.error(err);
    }
};
// Line 客服
const openCustomerService = () => {
    // LINE URL
    const lineUrl = 'line://ti/p/@9453vip'; // 手機 LINE APP
    const webUrl = 'https://line.me/R/ti/p/@9453vip'; // 網頁版

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
        // 先嘗試開啟 LINE APP
        window.location.href = lineUrl;

        // 設定一個延遲，如果無法開啟 APP 則導向網頁版
        setTimeout(() => {
            window.location.href = webUrl;
        }, 700);
    } else {
        // 桌面版直接開啟網頁版
        window.open(webUrl);
    }
};

onMounted(() => {
    // 處理動畫

    setTimeout(() => {
        lineBtnInAnimate.value = true;
    }, 150);

    setTimeout(() => {
        accountBtnInAnimate.value = true;
    }, 300);

    // 預設打開成年提醒，若已存入 localStorage 則不再打開
    if (!isAdult.value || isAdult.value !== true) {
        openAdultAlert();
    }
});
</script>

<template>
    <div class="main-page m-auto">
        <div class="main-content">
            <div class="my-logo">
                <img :src="slogan_01" alt="slogan_01" />
            </div>
            <div class="btns-box">
                <div>
                    <!-- <Transition
                        enter-active-class="animate__animated animate__bounceIn"
                    >
                        <LoginBtn
                            v-show="lineBtnInAnimate"
                            :size="`medium`"
                            :text="`LINE登入_dev`"
                            :color="`lineGreen`"
                            :btnFn="testLoing"
                            class="mb-[20px]"
                            :icon="LineIcon"
                        />
                    </Transition> -->
                    <Transition
                        enter-active-class="animate__animated animate__bounceIn"
                    >
                        <LoginBtn
                            v-show="lineBtnInAnimate"
                            :size="`medium`"
                            :text="`LINE登入`"
                            :color="`lineGreen`"
                            :btnFn="loginForPlay"
                            class="mb-[20px]"
                            :icon="LineIcon"
                        />
                    </Transition>
                </div>
            </div>

            <Headset class="main-head" @click="openCustomerService" />
        </div>

        <LoadingBg v-if="isLoading" />
    </div>
</template>

<style scoped>
body {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    background-image: url('@/assets/images/official/bg.jpg');
    background-size: cover;
    background-attachment: fixed;
}
.main-page {
    width: 100%;
    height: 100%;
    max-width: 430px;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-direction: row;
    background-image: url('@/assets/images/official/bg.jpg');
    background-size: cover;
    background-attachment: fixed;
    position: relative;
}
/*
.main-page {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: url('@/assets/images/official/bg.jpg');
    background-position: top;
    background-size: cover;
}
*/
.main-content {
    width: 100%;
    height: 100%;
    overflow: hidden;
    max-width: 430px;
    /*background-image: url('@/assets/images/play-now/lobby-background.png');*/
    margin: 0 auto;
}
/*
.main-page .main-content {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 32px;
    width: 100vw;
    height: 100vw;
}*/

.main-page .my-logo {
    top: 40px;
    position: relative;
}
.main-page .btns-box {
    width: 240px;
    margin: 16px auto 0;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    flex-wrap: wrap;
}

.main-head {
    width: 32px;
    height: 32px;
    padding: 4px;
    margin-top: 0;
    position: absolute;
    top: 96px;
    right: 0;
    cursor: pointer;
}
</style>
