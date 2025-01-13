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
const userInfoStore = useUserInfoStore();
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
    // 直接觸發 Line App 開啟頁面，並授權 Line 登入並導向
    window.location.href = 'https://liff.line.me/2006698562-oWrmjAwn'; // Line Console 的 LIFF URL
    liff.init({
        liffId: '2006698562-oWrmjAwn', // Line Developer Console 後台的 LIFF ID
        withLoginOnExternalBrowser: true
    })
        .then(() => {
            console.log('LIFF Initialization succeeded');
        })
        .catch((err) => {
            console.error('LIFF Initialization failed: ', err);
        });
};

/* ****@tag-dev**** */
const openTest = 1;
const testLoing = async () => {
    //測試登入到
    try {
        const response = await v1LineLoign();
        console.log('getLineLogin API Response', response.data);
        authStore.setToken(response.data.token);
        userInfoStore.setUserId(response.data.seq_user_id);
        alert('login id:' + response.data.seq_user_id);
    } catch (error) {
        alert('ERROR!');
        console.error('Fetching API Error:', error);
    }
    router.push('/play-now/lobby_test');
    return;
};
/* ****@tag-dev**** */

const lineLogin = async () => {
    /* ****@tag-dev**** */
    if (openTest == 1) {
        testLoing();
        return;
    }
    /* ****@tag-dev**** */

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

    // ========== 特殊處理: 針對前端瀏覽器的除錯，Line 官方已整合在 LIFF V2 框架（V1 已棄用） ========== //
    // 針對 iOS 的 Chrome, Firefox, Brave 以及其他半殘瀏覽器，需使用 openByLineApp
    // 強制開啟 Line 官方的 LIFF(Line Frontend Framework) URL 登入頁
    if (isIOS && (isChrome || isFirefox || (isMobile && !isSafari))) {
        console.log('使用 Line LIFF');
        // === iOS 的 Chrome, Firefox, Brave 瀏覽器 ===//
        // Brave 判斷: isIOS && isMobile
        // iOS 的 Firefox & Brave 無法自動開啟 Line App
        openByLineApp();
    } else if (isAndroid && ((isMobile && !isChrome) || isFirefox)) {
        console.log('使用 Line LIFF');
        // === Android 的 Brave 瀏覽器 === //
        // Brave 判斷: isAndroid && isMobile
        openByLineApp();
    } else {
        console.log('使用後端 getLineLogin API');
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
    if (!lineCode) {
        console.log('No line code provided');
        return;
    }

    // 確認有 lineCode 後才設置 loading 狀態
    isLoading.value = true;

    // 確認是否有代理連結 from localStorage
    let promotionLink = null;
    try {
        promotionLink = useLocalStorage.read('promotion_link');
        if (promotionLink) {
            console.log('代理連結 from localStorage: ', promotionLink);
        }
    } catch (error) {
        // host 連結不是代理連結，或是代理連結第一次登入時
        // 因為 localStorage 沒有 promotion_link，一定會跳出此訊息
        // 這是一個 Feature，不是 Bug
        console.log(
            '不存在代理連結: ',
            error.message,
            '可能是代理連結第一次登入，或本站非代理連結'
        );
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
            // 設置 token & userInfo
            authStore.setToken(response.data.token);
            userInfoStore.setUserId(response.data.memberID);

            // 成功登入，進入遊戲大廳
            router.push('/play-now/lobby');
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    } finally {
        // 不論成功或失敗，最後都要結束 loading 狀態
        isLoading.value = false;
        setLoaded();
    }
};

// Demo 用的，直接登入，正式版本要關閉
let clickCount = 0;
const handleDirectLogin = (test) => {
    clickCount++;
    if (clickCount === 9) {
        directLogin(test);
        clickCount = 0;
    }
};
const directLogin = async (test) => {
    try {
        // 直接寫死，使用 Nash 的測試用帳密
        let account = test === 1 ? 'nashtest0000001' : 'sybil123';
        const response = await login(account, '1234qweR');
        if (response.status === 'ok') {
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

onMounted(async () => {
    const urlParams = new URLSearchParams(window.location.search);
    lineCode.value = urlParams.get('code');
    // console.log('lineCode.value: ', lineCode.value);

    // 針對 LINE 的登入授權，重新導回此頁面的時候，會有 code 參數
    if (lineCode.value) {
        await getLineToken(lineCode.value);
    }
});

// const accountLogin = () => {
//     showAccountLogin.value = true;
//     currentTitle.value = '帳號登入';
//     currentContent.value = defineAsyncComponent(
//         () => import('./login/AccountLoginForm.vue')
//     );
// };

const openPopupBox = (content) => {
    showAccountLogin.value = true;
    currentContent.value = content;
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
});
</script>

<template>
    <div class="main-page">
        <div class="main-content">
            <div class="my-logo">
                <img :src="slogan_01" alt="slogan_01" />
            </div>
            <div class="btns-box">
                <div>
                    <Transition
                        enter-active-class="animate__animated animate__bounceIn"
                    >
                        <LoginBtn
                            v-show="lineBtnInAnimate"
                            :size="`medium`"
                            :text="`Line登入`"
                            :color="`lineGreen`"
                            :btnFn="lineLogin"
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
