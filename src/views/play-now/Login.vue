<script setup>
import { lineAuth, lineLogin } from '@/api/account';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getUserDevice } from '@/utils/common';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import liff from '@line/liff';
import { Headset } from 'lucide-vue-next';
import { defineAsyncComponent, onMounted, provide, ref, shallowRef } from 'vue';
import { useRouter } from 'vue-router';

const appVersion = import.meta.env.VITE_APP_VERSION;

const uStore = useUserInfoStore();
const lineBtnInAnimate = ref(false);
const accountBtnInAnimate = ref(false);

const router = useRouter();
const showAdultAlert = ref(null);
const currentTitle = ref(null);
const currentContent = shallowRef(null);

const { data: isAdult } = useLocalStorage('is_adult', null);

const openAdultAlert = () => {
    showAdultAlert.value = true;
    currentTitle.value = '溫馨提醒';
    currentContent.value = defineAsyncComponent(
        () => import('@/components/play-now/popup/AdultAlertPopup.vue')
    );
};

const closeAdultAlert = () => {
    showAdultAlert.value = false;
    currentTitle.value = null;
    currentContent.value = null;
};

provide('closeAdultAlert', closeAdultAlert);

const handleLogin = async () => {
    try {
        showLoading();
        const isMobile = getUserDevice() === 'mobile';

        if (isMobile) {
            // 初始化 LIFF
            await liff.init({
                liffId: import.meta.env.VITE_LIFF_ID,
                withLoginOnExternalBrowser: true
            });

            if (!liff.isLoggedIn()) {
                liff.login();
            }
            await handleLineLogin();
            router.push('/play-now/lobby');
        } else {
            lineAuth();
        }
    } catch (err) {
        console.error('登入處理失敗:', err);
    } finally {
        hideLoading();
    }
};

const handleLineLogin = async () => {
    const profile = await liff.getProfile();
    const idToken = liff.getIDToken();
    const accessToken = liff.getAccessToken();
    sessionStorage.setItem('token', accessToken);

    const payload = {
        device_id: '',
        id_token: idToken,
        line_user_profile: {
            displayName: profile.displayName,
            userId: profile.userId,
            pictureUrl: profile.pictureUrl,
            statusMessage: profile.statusMessage
        },
        platform_code: '00000000-0000-0000-0000-000000000000',
        utm: localStorage.getItem('utm') || ''
    };

    try {
        const res = await lineLogin(payload);
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;

        const { is_new } = res.data.data;

        if (is_new) {
            // x tracking new register event
            if (payload.utm == 'x') {
                // x tracking new register event
                window.twq('event', 'tw-p5atg-p5dbn', {});
            } else {
                fbq('track', 'CompleteRegistration', {
                    content_name: '會員註冊',
                    status: '成功'
                });
            }
        }
    } catch (err) {
        const { code } = err.response.data;
        if (code === constant.ResponseCode.ErrorCodeAccountDisabled) {
            await showReminder(constant.ErrorCodeMessage[code]);
            window.location.href = '/play-now/login';
        }
        console.error(err);
    }
};
// const loginForPlay = async () => {
//     try {
//         const token = sessionStorage.getItem('token');
//         if (!token) {
//             // 設置 sessionStorage， beforeEach允許進入
//             sessionStorage.setItem('isLoggingIn', 'true');
//             await lineAuth();
//             return;
//         }

//         router.push('/play-now/lobby');
//     } catch (err) {
//         console.error(err);
//     }
// };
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

onMounted(async () => {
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
    <div
        class="main-page m-auto h-dvh bg-login bg-cover bg-no-repeat bg-center relative"
    >
        <div class="main-content flex justify-center items-end">
            <div class="absolute bottom-20">
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="lineBtnInAnimate"
                        :size="'medium'"
                        :color="'lineGreen'"
                        :text="'馬上玩'"
                        :btnFn="handleLogin"
                    />
                </Transition>
            </div>
            <Headset
                class="main-head bg-white/30 text-white backdrop-blur-2xl rounded-full"
                @click="openCustomerService"
            />
            <span class="text-gray-700 ml-auto pr-0.5">{{ appVersion }}</span>
        </div>

        <PopupBoxMidair
            :isOpen="showAdultAlert"
            :titleComponent="currentTitle"
            :contentComponent="currentContent"
            @close="showAdultAlert = false"
            :withCloseUI="false"
        />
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

.main-content {
    width: 100%;
    height: 100%;
    overflow: hidden;
    max-width: 430px;
    margin: 0 auto;
}

.main-page .my-logo {
    top: 40px;
    position: relative;
}

.main-page .btns-box {
    width: 240px;
    display: flex;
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
    right: 4px;
    cursor: pointer;
}
</style>
