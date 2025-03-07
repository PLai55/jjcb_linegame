<script setup>
import LobbyFooter from '@/components/play-now/main-template/LobbyFooter';
import LobbyHeader from '@/components/play-now/main-template/LobbyHeader';
import MainContent from '@/components/play-now/main-template/MainContent';
import { useLineLogin } from '@/composables/useLineLogin';
import { useLoading } from '@/composables/useLoading';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getUserDevice } from '@/utils/common';
import liff from '@line/liff';
import { onMounted, ref, watch } from 'vue';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');

const { handleLineCallback, handleUserProfile, handleLineLogin } =
    useLineLogin();

const uStore = useUserInfoStore();
const chatStore = useChatServiceStore();

registerChild('header');
registerChild('main');
registerChild('footer');
const loading = ref(true);
const gameLoading = ref(false);

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

const handleGameLoading = (value) => {
    gameLoading.value = value;
};

onMounted(async () => {
    // 清除localstorage內的token，只存放在session storage
    if (localStorage.getItem('token')) {
        localStorage.removeItem('token');
    }
    const isMobile = getUserDevice() === 'mobile';

    if (isMobile) {
        await liff.init({
            liffId: import.meta.env.VITE_LIFF_ID
        });

        if (liff.isLoggedIn()) {
            const profile = await liff.getProfile();
            uStore.setLineProfile(profile);

            const tokenResult = {
                id_token: liff.getIDToken(),
                accesstoken: liff.getAccessToken()
            };

            handleLineLogin(tokenResult, profile);
        }
    } else {
        if (!uStore.isLoggin) {
            const token = sessionStorage.getItem('token');
            if (token) {
                const parseToken = JSON.parse(token);
                await handleUserProfile(parseToken);
            } else {
                await handleLineCallback();
            }
        }
    }
    chatStore.start();
});
</script>

<template>
    <div
        class="lobby-wrapper game max-w-450 h-dvh mx-auto"
        v-if="uStore.isLoggin"
    >
        <LobbyHeader @componentLoaded="setChildLoaded('header')" />
        <MainContent
            @componentLoaded="setChildLoaded('main')"
            @gameLoading="handleGameLoading"
        />
        <LobbyFooter @componentLoaded="setChildLoaded('footer')" />
    </div>
</template>

<style scoped>
.lobby-wrapper {
    position: relative;
    overflow: hidden;
    /* max-width: 430px; */
    background-image: url('@/assets/images/play-now/lobby-background.png');
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
}

body::-webkit-scrollbar {
    display: none;
    /* 隱藏滾動條 (僅適用於 Webkit 瀏覽器，如 Chrome、Safari) */
}
</style>
