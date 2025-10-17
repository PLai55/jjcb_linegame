<script setup>
import { ref, shallowRef, defineAsyncComponent, onMounted, provide } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair.vue';
import { Headset } from 'lucide-vue-next';
import iconLoginLine from '@/assets/images/play-now/icon-login-line.png';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useUTMSource } from '@/composables/useUTMSource';
import { getUserDevice } from '@/utils/common';
import liff from '@line/liff';
import RegisterPopup from '@/components/play-now/popup/RegisterPopup.vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const appVersion = import.meta.env.VITE_APP_VERSION;

const {
    handleLogin,
    handleTelegramLogin,
    handleAccountLogin,
    showRegisterPopup
} = useThirdPartyLogin();
const {
    handleLogin,
    handleTelegramLogin,
    handleAccountLogin,
    showRegisterPopup
} = useThirdPartyLogin();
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
    const lineUrl = 'line://ti/p/@9453vip';
    const webUrl = 'https://line.me/R/ti/p/@9453vip';
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
        window.location.href = lineUrl;
        setTimeout(() => (window.location.href = webUrl), 700);
        setTimeout(() => (window.location.href = webUrl), 700);
    } else window.open(webUrl);
};

onMounted(async () => {
    setTimeout(() => (lineBtnInAnimate.value = true), 150);
    setTimeout(() => (accountBtnInAnimate.value = true), 300);
    setTimeout(() => {
        if (!isAdult.value || isAdult.value !== true) openAdultAlert();
    }, 400);

    let authData = JSON.parse(localStorage.getItem('auth_result'));
    if (authData) {
        await handleTelegramLogin(authData, route, router);
        localStorage.removeItem('auth_result');
    }
});

updateUTMSource();

const isMobile = getUserDevice() === 'mobile';
if (isMobile && !liff.isInClient()) {
    const urlParams = new URLSearchParams(window.location.search);
    const liffUrl = new URL(
        `https://line.me/R/app/${import.meta.env.VITE_LIFF_ID}`
    );
    const liffUrl = new URL(
        `https://line.me/R/app/${import.meta.env.VITE_LIFF_ID}`
    );
    urlParams.forEach((value, key) => liffUrl.searchParams.set(key, value));
    window.location.href = liffUrl.toString();
}
</script>

<template>
    <div
        class="main-page m-auto h-dvh bg-login bg-cover bg-no-repeat bg-center relative"
    >
        <div class="main-content flex justify-center items-end">
            <div class="flex flex-col items-center gap-y-4 absolute bottom-20">
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="lineBtnInAnimate"
                        :size="'medium'"
                        :color="'lineGreen'"
                        :text="'Line登入'"
                        :btnFn="handleLogin"
                        :icon-src="iconLoginLine"
                    />
                </Transition>
                <Transition
                    enter-active-class="animate__animated animate__bounceIn"
                >
                    <GenericBtn
                        v-show="accountBtnInAnimate"
                        :size="'medium'"
                        :color="'purple'"
                        :text="'帳號密碼登入'"
                        :btnFn="handleAccountLogin"
                    />
                </Transition>
            </div>
            <Headset
                class="main-head bg-white/30 text-[#FF4718] backdrop-blur-2xl rounded-full"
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
        <PopupBoxMidair
            :isOpen="showAdultAlert"
            :titleComponent="currentTitle"
            :contentComponent="currentContent"
            @close="showAdultAlert = false"
            :withCloseUI="false"
        />

        <RegisterPopup
            :visible="showRegisterPopup"
            @close="showRegisterPopup = false"
            @register="
                (formData) => {
                    console.log('註冊帳號資料', formData);
                }
            "
        />
    </div>
        <RegisterPopup
            :visible="showRegisterPopup"
            @close="showRegisterPopup = false"
            @register="
                (formData) => {
                    console.log('註冊帳號資料', formData);
                }
            "
        />
    </div>
</template>
