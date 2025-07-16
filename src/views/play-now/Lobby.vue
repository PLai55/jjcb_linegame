<script setup>
import LobbyFooter from '@/components/play-now/main-template/LobbyFooter';
import LobbyHeader from '@/components/play-now/main-template/LobbyHeader';
import MainContent from '@/components/play-now/main-template/MainContent';
import { useLineLogin } from '@/composables/useLineLogin';
import { useLoading } from '@/composables/useLoading';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');
const { handleUserProfile, handleLineCallback, handleLogout } = useLineLogin();
const uStore = useUserInfoStore();
const chatStore = useChatServiceStore();
const friendStore = useFriendStore();

registerChild('header');
registerChild('main');
registerChild('footer');
const loading = ref(true);
const gameLoading = ref(false);
const showGoTop = ref(false);

const mainContentRef = useTemplateRef('mainContentRef');

const handleGameLoading = (value) => {
    gameLoading.value = value;
};

const handleUnload = (event) => {
    event.preventDefault();
    handleLogout();
};

const handleScrollToTop = () => {
    mainContentRef.value?.scrollToTop();
};

const handleScroll = () => {
    if (mainContentRef.value?.scrollParent) {
        showGoTop.value = mainContentRef.value.scrollParent.scrollTop > 0;
    }
};

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

window.addEventListener('beforeunload', handleUnload);

onMounted(async () => {
    // 清除localstorage內的token，只存放在session storage
    if (localStorage.getItem('token')) {
        localStorage.removeItem('token');
    }

    if (!uStore.isLoggin) {
        const token = sessionStorage.getItem('token');
        if (token) {
            const parseToken = JSON.parse(token);
            await handleUserProfile(parseToken);
        } else {
            await handleLineCallback();
        }
    }

    if (uStore.isLoggin) {
        chatStore.start();
        friendStore.getFriendList();
    }

    if (mainContentRef.value?.scrollParent) {
        mainContentRef.value.scrollParent.addEventListener(
            'scroll',
            handleScroll
        );
    }
});

onBeforeUnmount(() => {
    if (mainContentRef.value?.scrollParent) {
        mainContentRef.value.scrollParent.removeEventListener(
            'scroll',
            handleScroll
        );
    }
    window.removeEventListener('beforeunload', handleUnload);
});
</script>

<template>
    <div
        class="lobby-wrapper game max-w-450 h-dvh mx-auto"
        v-if="uStore.isLoggin"
    >
        <LobbyHeader @componentLoaded="setChildLoaded('header')" />
        <MainContent
            ref="mainContentRef"
            @componentLoaded="setChildLoaded('main')"
            @gameLoading="handleGameLoading"
        />
        <LobbyFooter
            :show-go-top="showGoTop"
            @componentLoaded="setChildLoaded('footer')"
            @scrollToTop="handleScrollToTop"
        />
    </div>
    <div class="game-menu-back absolute left-2 bottom-20"></div>
</template>

<style scoped>
.lobby-wrapper {
    position: relative;
    overflow: hidden;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
    background: #fbfbfb;
}

body::-webkit-scrollbar {
    display: none;
    /* 隱藏滾動條 (僅適用於 Webkit 瀏覽器，如 Chrome、Safari) */
}
</style>
