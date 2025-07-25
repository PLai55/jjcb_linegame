<script setup>
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import { useLineLogin } from '@/composables/useLineLogin';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useUTMSource } from '@/composables/useUTMSource';
import { getUserDevice } from '@/utils/common';
import liff from '@line/liff';
import { Headset } from 'lucide-vue-next';
import { defineAsyncComponent, onMounted, provide, ref, shallowRef } from 'vue';
import { TelegramAuth } from '@/api/account';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
const router = useRouter();
const route = useRoute();

const appVersion = import.meta.env.VITE_APP_VERSION;
const { handleLogin } = useLineLogin();
const { updateUTMSource } = useUTMSource();

const lineBtnInAnimate = ref(false);
const accountBtnInAnimate = ref(false);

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

    // 取得TG回傳參數
    const hash = window.location.hash; // e.g. "#tgAuthResult=eyJpZCI6NjAw..."
    const params = new URLSearchParams(hash.slice(1)); // 移除 '#' 再 parse

    const tgAuthResult = params.get('tgAuthResult');
    if (tgAuthResult) {
        try {
            const jsonStr = atob(tgAuthResult);
            const user = JSON.parse(jsonStr);
            // 傳回主頁（opener）登入資料
            if (window.opener) {
                window.opener.postMessage(
                    {
                        type: 'telegram-login',
                        data: user
                    },
                    window.location.origin
                ); // 指定安全的來源

                window.close(); // 登入完成自動關閉視窗
            } else {
                // fallback：如果不是跳窗方式，就自己處理登入
                await handleTelegramLogin(user, route, router);
            }
        } catch (err) {
            console.error(err);
        }
    }
});

updateUTMSource();
const isMobile = getUserDevice() === 'mobile';
if (isMobile && !liff.isInClient()) {
    const urlParams = new URLSearchParams(window.location.search);
    const liffUrl = new URL(
        `https://line.me/R/app/${import.meta.env.VITE_LIFF_ID}`
    );
    urlParams.forEach((value, key) => {
        liffUrl.searchParams.set(key, value); // 傳遞所有參數
    });
    window.location.href = liffUrl.toString();
}
</script>

<template>
    <div
        class="main-page m-auto h-dvh bg-login bg-cover bg-no-repeat bg-center relative"
    >
        <div class="main-content flex justify-center items-end">
            <div class="flex flex-col items-center gap-y-4 absolute bottom-20">
                <button type="button" class="w-2/3" @click="handleLogin">
                    <img src="@/assets/images/play-now/line.webp" alt="" />
                </button>
                <button type="button" class="w-2/3" @click="TelegramAuth">
                    <img src="@/assets/images/play-now/tg.webp" alt="" />
                </button>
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
