<script setup>
import { ref, provide, shallowRef, defineAsyncComponent, onMounted } from 'vue';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import LoginBtn from '@/components/data-entry/buttons/LoginBtn';
import { Headset } from 'lucide-vue-next';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { useRouter } from 'vue-router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import LineIcon from '@/components/play-now/LineIcon.vue';
import LoadingBg from '@/components/feedback/LoadingBg';
import { lineLogin as v1LineLoign } from '@/api/v1/auth/lineLogin';
import { lineAuth } from '@/api/login/line';

const appVersion = import.meta.env.VITE_APP_VERSION;

const isLoading = ref(false);
const lineBtnInAnimate = ref(false);
const accountBtnInAnimate = ref(false);

const uStore = useUserInfoStore();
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

/* ****@tag-dev**** */
const testLoing = async () => {
    //測試登入到
    try {
        const response = await v1LineLoign();
        console.log('getLineLogin API Response', response.data);
        uStore.setOfficialProfile(response.data);
        uStore.isLoggin = true;
        alert('login id:' + response.data.seq_user_id);
        router.push('/play-now/lobby');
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

        router.push('/play-now/lobby');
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
    <div
        class="main-page m-auto h-dvh bg-login bg-cover bg-no-repeat bg-center relative"
    >
        <div class="main-content flex justify-center items-end">
            <div class="absolute bottom-20">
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
                        :text="`馬上玩`"
                        :color="`lineGreen`"
                        :btnFn="loginForPlay"
                        :icon="LineIcon"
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
