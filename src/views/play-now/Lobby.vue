<script setup>
import LobbyFooter from '@/components/play-now/main-template/LobbyFooter';
import LobbyHeader from '@/components/play-now/main-template/LobbyHeader';
import MainContent from '@/components/play-now/main-template/MainContent';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { useLoading } from '@/composables/useLoading';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import {
    defineAsyncComponent,
    markRaw,
    onBeforeUnmount,
    onMounted,
    ref,
    useTemplateRef,
    watch
} from 'vue';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');
const { handleUserProfile, handleLineCallback, handleLogout } =
    useThirdPartyLogin();
const uStore = useUserInfoStore();
const chatStore = useChatServiceStore();
const friendStore = useFriendStore();

const { isLoggin } = storeToRefs(uStore);

registerChild('header');
registerChild('main');
registerChild('footer');
const loading = ref(true);
const gameLoading = ref(false);

const lobbyFooterRef = useTemplateRef('lobbyFooterRef');

const handleGameLoading = (value) => {
    gameLoading.value = value;
};

const handleUnload = (event) => {
    event.preventDefault();
};

const handleOpenChat = () => {
    if (lobbyFooterRef.value) {
        lobbyFooterRef.value.openPopup({
            text: '聊天',
            content: markRaw(
                defineAsyncComponent(
                    () => import('@/components/play-now/chat/Chat.vue')
                )
            ),
            title: '聊天'
        });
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
    if (!isLoggin.value) {
        const token = sessionStorage.getItem('token');
        if (token) {
            const parseToken = JSON.parse(token);
            await handleUserProfile(parseToken);
        } else {
            await handleLineCallback();
        }
    }

    if (isLoggin.value) {
        chatStore.start();
        friendStore.getFriendList();
    }
});

onBeforeUnmount(() => {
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
            @openChat="handleOpenChat"
        />
        <LobbyFooter
            ref="lobbyFooterRef"
            @componentLoaded="setChildLoaded('footer')"
        />
    </div>
    <div class="game-menu-back absolute left-2 bottom-20"></div>
</template>

<style scoped>
.lobby-wrapper {
    position: relative;
    /* overflow: hidden; */
    margin: 0 auto;
    /* display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column; */
    text-align: center;
    background: #fbfbfb;
}

body::-webkit-scrollbar {
    display: none;
    /* 隱藏滾動條 (僅適用於 Webkit 瀏覽器，如 Chrome、Safari) */
}
</style>
