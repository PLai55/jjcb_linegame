<script setup>
import { ref, provide, shallowRef, defineAsyncComponent, onMounted } from 'vue';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import {
    MessageCircle,
    Facebook,
    CircleUserRound,
    MessageCircleMore
} from 'lucide-vue-next';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { useRouter } from 'vue-router';
import { getLineLoginUrl } from '@/api/auth/line/getLineLoginUrl';
import { lineCallback } from '@/api/auth/line/lineCallback';
import { useAuthStore } from '@/stores/useAuthStore';
import Flakes from './login/Flakes';
import liff from '@line/liff';

// TODO: Demo用的，直接登入
import { login } from '@/api/auth/login';
import { BGMPlay } from '@/utils/bgmManager';

const logoInAnimate = ref(false);
const lineBtnInAnimate = ref(false);
const accountBtnInAnimate = ref(false);

const authStore = useAuthStore();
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

// TODO: Demo 用的，直接登入
const directLogin = async () => {
    // authStore.setDirectLoginMode(); // 啟用直接登入模式
    // router.push('/play-now/lobby');

    try {
        const response = await login('nashtest0000001', '1234qweR');
        console.log('response!!!!! = ' + response);
        if (response.status === 'ok') {
            // 播放背景音樂
            // BGMPlay();

            // 設置 token
            authStore.setToken(response.data.token);

            // 導航到大廳
            router.push('/play-now/lobby');
        }
    } catch (error) {
        console.error('Login failed:', error);
    }
};

provide('closeAdultAlert', closeAdultAlert);

onMounted(() => {
    // 預設打開成年提醒，若已存入 localStorage 則不再打開
    if (!isAdult.value || isAdult.value !== true) {
        openAdultAlert();
    }
});

const checkIsAgentLink = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('promotionLink');
};

const lineCode = ref(null);

const openByLineApp = async () => {
    window.location.href = 'https://liff.line.me/2005494894-J9Pl6Ba5';
    // 直接觸發 Line App 開啟頁面，並授權 Line 登入並導向
    liff.init({
        liffId: '2005494894-J9Pl6Ba5', // Line Developer Console 的 LIFF ID
        withLoginOnExternalBrowser: true
    })
        .then(() => {
            console.log('LIFF Initialization succeeded');
        })
        .catch((err) => {
            console.error('LIFF Initialization failed: ', err);
        });
};

const lineLogin = async () => {
    // 假如有代理連結，存入 localStorage
    const isAgentLink = checkIsAgentLink();
    if (isAgentLink) {
        // console.log('promotionLink from url: ', isAgentLink);

        const { data: promotionLink } = useLocalStorage('promotion_link', null);
        promotionLink.value = isAgentLink;
        // console.log('promotionLink 已存入: ', promotionLink.value);
    }

    // 判斷情境：針對在 iOS 以 Chrome 開啟網頁時
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /mobile/.test(userAgent);
    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = (isMobile && !isIOS) || /android/.test(userAgent);
    const isChrome = /crios|chrome|chromium|chromeos/i.test(userAgent);
    const isFirefox = /fxios|firefox/i.test(userAgent);
    const isSafari = /safari/.test(userAgent);
    // const isDDG = /ddg/.test(userAgent); // DuckDuckGo 不額外處理，因為 DDG 預設在 iOS 會遵循 Safari 的規則，在 Android 會遵循 Chrome 的規則

    if (isIOS && (isChrome || isFirefox || (isMobile && !isSafari))) {
        // === iOS 的 Chrome, Firefox, Brave 瀏覽器 ===//
        // Brave 判斷: isIOS && isMobile
        // iOS 的 Firefox & Brave 無法自動開啟 Line App
        openByLineApp();
    } else if (isAndroid && ((isMobile && !isChrome) || isFirefox)) {
        // === Android 的 Brave 瀏覽器 === //
        // Brave 判斷: isAndroid && isMobile
        openByLineApp();
    } else {
        // === iOS Safari && Android Chrome, Firefox && 電腦版網頁 === //
        try {
            const response = await getLineLoginUrl();
            if (response.status === 'ok') {
                console.log('getLineLogin API Response', response.data);
                // 跳轉到 Line 授權頁面
                window.location.href = response.data;
            }
        } catch (error) {
            console.error('Fetching API Error:', error);
        }
    }
};

const getLineToken = async (lineCode) => {
    // 確認是否有代理連結 from localStorage
    let promotionLink = null;
    try {
        promotionLink = useLocalStorage.read('promotion_link');
        if (promotionLink) {
            // console.log('代理連結 from localStorage: ', promotionLink);
        }
    } catch (error) {
        console.error('不存在代理連結: ', error.message);
    }

    // 用 lineCode 獲取自家的 line token 並登入
    try {
        console.log('lineCode: ', lineCode);
        const userDeviceId = Math.floor(Math.random() * 1000000);
        const userPlatform = 2;
        const currentHost = window.location.host;

        const response = promotionLink
            ? await lineCallback(
                  lineCode,
                  userDeviceId,
                  userPlatform,
                  currentHost,
                  promotionLink
              )
            : await lineCallback(
                  lineCode,
                  userDeviceId,
                  userPlatform,
                  currentHost
              );

        // console.log('lineCallback API Response: ', response);

        if (response.status === 'ok') {
            authStore.setToken(response.data.token);

            // 成功登入，進入遊戲大廳
            router.push('/play-now/lobby');
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

onMounted(async () => {
    const urlParams = new URLSearchParams(window.location.search);
    lineCode.value = urlParams.get('code');
    // console.log('lineCode.value: ', lineCode.value);

    // 針對 LINE 的登入授權，重新導回此頁面的時候，會有 code 參數
    if (lineCode.value) {
        await getLineToken(lineCode.value);
    }
});

const accountLogin = () => {
    showAccountLogin.value = true;
    currentTitle.value = '帳號登入';
    currentContent.value = defineAsyncComponent(
        () => import('./login/AccountLoginForm.vue')
    );
};

onMounted(() => {
    // 處理動畫
    setTimeout(() => {
        logoInAnimate.value = true;
    }, 150);

    setTimeout(() => {
        lineBtnInAnimate.value = true;
    }, 150);

    setTimeout(() => {
        accountBtnInAnimate.value = true;
    }, 300);
});
</script>

<template>
    <div
        class="login-wrapper max-w-[430px] w-full h-full overflow-hidden bg-[#fff8e4] relative flex flex-col items-center text-center mx-auto my-0"
    >
        <Transition>
            <div class="light-box z-10"></div>
        </Transition>

        <Flakes />
        <div
            class="w-full h-full flex justify-center items-center flex-col z-20"
        >
            <div class="logo-area">
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <div
                        v-show="logoInAnimate"
                        class="logo-box px-[24px] py-[64px] w-full h-fit"
                    >
                        <img
                            src="@/assets/images/pineapple-logo.png"
                            alt=""
                            class="w-full h-full"
                        />
                    </div>
                </Transition>
            </div>
            <div class="btns-box mt-0 pt-0">
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="lineBtnInAnimate"
                        :size="`medium`"
                        :text="`直接登入`"
                        :color="`lineGreen`"
                        :btnFn="directLogin"
                        class="mb-[28px]"
                        :icon="MessageCircle"
                    />
                </Transition>
                <!-- <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="lineBtnInAnimate"
                        :size="`medium`"
                        :text="`LINE登入`"
                        :color="`lineGreen`"
                        :btnFn="lineLogin"
                        class="mb-[28px]"
                        :icon="MessageCircle"
                    />
                </Transition> -->
                <!-- <GenericBtn
                    :size="`medium`"
                    :text="`Facebook登入`"
                    :color="`fbBlue`"
                    class="mb-[28px]"
                    :icon="Facebook"
                /> -->
                <!-- <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="accountBtnInAnimate"
                        :size="`medium`"
                        :text="`帳號登入`"
                        :color="`yellow`"
                        class="mb-[28px]"
                        :btnFn="accountLogin"
                        :icon="CircleUserRound"
                    />
                </Transition> -->
                <!-- <GenericBtn
                    :size="`medium`"
                    :text="`簡訊登入`"
                    :color="`white`"
                    class="mb-[28px]"
                    :icon="MessageCircleMore"
                /> -->
            </div>
        </div>

        <div class="footer-money">
            <div class="money-a"></div>
            <div class="money-b"></div>
            <div class="money-c"></div>
        </div>

        <!-- Popup: Adult Alert  -->
        <PopupBoxMidair
            :isOpen="showAdultAlert"
            :titleComponent="currentTitle"
            :contentComponent="currentContent"
            @close="showAdultAlert = false"
            :withCloseUI="false"
        />

        <!-- Popup: Accout Login -->
        <PopupBoxMidair
            :isOpen="showAccountLogin"
            :titleComponent="currentTitle"
            :contentComponent="currentContent"
            @close="showAccountLogin = false"
        />
    </div>
</template>

<style scoped>
.login-wrapper {
    background-image: url('@/assets/images/play-now/login-bg.jpg');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center center;

    .light-box {
        width: 100%;
        height: 100%;
        position: absolute;
        top: -25%;
        left: 0;

        background-image: url('@/assets/images/play-now/bg-light.png');
        background-position: center center;
        background-size: contain;
        background-repeat: no-repeat;
        animation: rotate-animation 30s linear 2.5s infinite;
        opacity: 0;
    }

    .btns-box {
        width: 240px;
        margin: 16px auto 0;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }

    .footer-money {
        width: 110%;
        height: 30vh;
        left: -5%;
        display: flex;
        justify-content: center;
        perspective: 1000px;
        transform-style: preserve-3d;
        overflow: hidden;
        align-items: flex-end;
        flex-direction: column;

        .money-a,
        .money-b,
        .money-c {
            width: 100%;
            height: 100%;
            position: absolute;
            bottom: -50px;
            left: 0;
            background-position: center center;
            background-size: contain;
            background-repeat: no-repeat;
            animation-duration: 6s;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        .money-a {
            background-image: url('@/assets/images/play-now/money-a.png');
            animation-name: float-a;
        }

        .money-b {
            background-image: url('@/assets/images/play-now/money-b.png');
            animation-name: float-b;
        }

        .money-c {
            background-image: url('@/assets/images/play-now/money-c.png');
            animation-name: float-c;
        }
    }
}

@keyframes rotate-animation {
    0% {
        transform: rotate(0deg) scale(1.2);
        opacity: 0.05;
    }
    25% {
        transform: rotate(-90deg) scale(2);
        opacity: 0.1;
    }
    50% {
        transform: rotate(-180deg) scale(2.4);
        opacity: 0.2;
    }
    75% {
        transform: rotate(-270deg) scale(2);
        opacity: 0.1;
    }
    100% {
        transform: rotate(-360deg) scale(1.2);
        opacity: 0.05;
    }
}

@keyframes float-a {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

@keyframes float-b {
    0%,
    100% {
        transform: translateY(-10px);
    }
    25% {
        transform: translateY(-5px);
    }
    75% {
        transform: translateY(-15px);
    }
}

@keyframes float-c {
    0%,
    100% {
        transform: translateY(10px);
    }
    33% {
        transform: translateY(0px);
    }
    66% {
        transform: translateY(15px);
    }
}
</style>
