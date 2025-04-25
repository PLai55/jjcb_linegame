<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import RegisterBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import RegisterPopup from '@/components/play-now/popup/RegisterPopup.vue';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import { useLineLogin } from '@/composables/useLineLogin';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useUTMSource } from '@/composables/useUTMSource';
import { getUserDevice } from '@/utils/common';
import liff from '@line/liff';
import { Headset } from 'lucide-vue-next';
import { defineAsyncComponent, onMounted, provide, ref, shallowRef } from 'vue';
const showRegisterPopup = ref(false);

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
            <RegisterPopup
                :visible="showRegisterPopup"
                @close="showRegisterPopup = false"
            ></RegisterPopup>
            <div class="absolute bottom-20 flex gap-[10px]">
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="lineBtnInAnimate"
                        :size="'small'"
                        :color="'lineGreen'"
                        :text="'Line直接玩'"
                        @click="handleLogin"
                        :btnFn="() => {}"
                    />
                </Transition>
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <RegisterBtn
                        v-show="lineBtnInAnimate"
                        :size="'small'"
                        :color="'lineGreen'"
                        :text="'註冊帳號'"
                        @click="showRegisterPopup = true"
                        :btnFn="() => {}"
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
