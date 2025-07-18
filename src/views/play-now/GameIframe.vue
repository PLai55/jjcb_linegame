<script setup>
import * as api from '@/api/game';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { showReminder } from '@/components/play-now/popup/popupService';
import { useOrientation } from '@/composables/useOrientation';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { BGMStop } from '@/utils/bgmManager';
import constant from '@/utils/constant';
import { Expand } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import {
    computed,
    onMounted,
    onUnmounted,
    reactive,
    ref,
    useTemplateRef
} from 'vue';
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();
const gameIframe = useTemplateRef('gameIframe');

const { updateOrientation } = useOrientation();
const { notify } = storeToRefs(useChatServiceStore());

const isMobile = computed(() => uStore.deviceType === 'mobile');
const originalWidth = ref(window.outerWidth);
const originalHeight = ref(window.outerHeight);
const isLandscapeScreen = ref(false);
const isInGame = ref(false);
const isRedirecting = ref(false);
const wakeLock = ref(null); // 螢幕長亮
const gameType = ref(null);

const activeGame = reactive({
    id: '',
    url: ''
});

const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
};

const restoreWindowSize = () => {
    if (isLandscapeScreen.value) {
        window.resizeTo(originalWidth.value, originalHeight.value);
        isLandscapeScreen.value = false;
    }
};

/** 選擇遊戲 */
const getGameEnterance = async () => {
    showLoading();
    try {
        const { id, screen, type } = route.query;
        gameType.value = Number(type);
        checkIframeOrientation(screen);

        const params = {
            id: id,
            gameType: uStore.deviceType,
            locale: 'zh-tw'
        };

        const result = await api.getGameTicket(params);
        const { url } = result.data.data;

        if (url) {
            BGMStop();
            await api.enterGame();
            activeGame.id = id;
            activeGame.url = url;

            isInGame.value = true;
        }
    } catch (err) {
        const { code } = err.response.data;
        if (code === constant.ResponseCode.ErrorCodeUserAlreadyInGame) {
            await leaveGame();
            await showReminder(`${constant.ErrorCodeMessage[code]}`);
            isRedirecting.value = true;
            router.push({ name: 'play-now-lobby' });
        }
    } finally {
        if (gameType.value === constant.GameType.Chess) {
            setTimeout(() => {
                hideLoading();
            }, 3000);
        } else {
            hideLoading();
        }
    }
};

// step 1. 通知後端離開遊戲
// step 2. 離開後將遊戲幣轉回平台
const leaveGame = async () => {
    showLoading();
    try {
        const params = {
            id: activeGame.id,
            gameType: uStore.deviceType,
            locale: 'zh-tw'
        };

        restoreWindowSize();
        // await api.exchangeCoin();
        await api.leaveGame(params);
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const checkIframeOrientation = (screen) => {
    if (Number(screen) === constant.ScreenType.Landscape) {
        isLandscapeScreen.value = true;
        const height =
            gameIframe.value.contentWindow.document.body.scrollHeight;
        const width = gameIframe.value.contentWindow.document.body.scrollWidth;

        // 橫向 寬高相反
        window.resizeTo(height, width);
        if (!isMobile.value && isLandscapeScreen.value) {
            toggleFullScreen();
        }
    }
};

// 啟用 Wake Lock
const requestWakeLock = async () => {
    if ('wakeLock' in navigator) {
        try {
            wakeLock.value = await navigator.wakeLock.request('screen');

            // 監聽釋放事件
            wakeLock.value.addEventListener('release', () => {
                requestWakeLock();
            });
        } catch (err) {
            console.error(err);
        }
    } else {
        console.warn('No Support Wake Lock API');
    }
};

const handleVisibilityChange = () => {
    if (!document.hidden) {
        requestWakeLock();
    }
};

// 釋放 Wake Lock
const releaseWakeLock = async () => {
    if (wakeLock.value) {
        await wakeLock.value.release();
        wakeLock.value = null;
    }
};

onMounted(async () => {
    await getGameEnterance();

    requestWakeLock();
    document.addEventListener('visibilitychange', handleVisibilityChange);
});

onUnmounted(() => {
    releaseWakeLock();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
});

onBeforeRouteLeave(async (to, from, next) => {
    console.log(notify.value);
    if (isRedirecting.value || notify.value.offline || notify.value.relogin) {
        next();
        return;
    }

    await showReminder('確定要退出遊戲嗎？', {
        showCancel: true
    }).then(async () => {
        await leaveGame();
        window.removeEventListener('resize', updateOrientation);
        next();
    });
});
</script>
<template>
    <div class="flex justify-center items-center relative">
        <div
            v-if="isMobile"
            class="absolute z-10 portrait:left-2 portrait:top-2 landscape:left-2 landscape:top-2"
        >
            <RouterLink to="lobby">
                <img
                    class="h-10 w-10"
                    src="@/assets/images/game/back.webp"
                    alt=""
                />
            </RouterLink>
        </div>
        <div
            v-else
            class="w-dvw fixed top-0 z-10 backdrop-blur bg-white/20 flex justify-between p-2"
        >
            <RouterLink to="lobby" class="bg-white rounded-xl px-2">
                回到大廳
            </RouterLink>
            <button type="button" class="bg-white rounded-xl p-1">
                <Expand class="h-4 w-4" @click="toggleFullScreen" />
            </button>
        </div>
        <div class="w-dvw h-dvh fixed top-0 left-0">
            <iframe
                ref="gameIframe"
                :src="activeGame.url"
                frameborder="0"
                class="w-full h-full"
                :class="{ 'pt-10': !isMobile }"
            ></iframe>
        </div>
    </div>
</template>
<style scoped>
@media (max-width: 768px) and (orientation: landscape) {
    iframe {
        padding-top: env(safe-area-inset-top);
        padding-bottom: env(safe-area-inset-bottom);
        padding-left: env(safe-area-inset-left);
        padding-right: env(safe-area-inset-right);
    }
}
</style>
