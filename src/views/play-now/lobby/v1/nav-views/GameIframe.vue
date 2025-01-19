<script setup>
import * as api from '@/api/v1/game/game';
import { Expand } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { onMounted, reactive, ref, useTemplateRef } from 'vue';
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router';
import { BGMStop } from '@/utils/bgmManager';
const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();

const gameIframe = useTemplateRef('gameIframe');
const originalWidth = ref(window.outerWidth);
const originalHeight = ref(window.outerHeight);
const isLandscapeScreen = ref(false);
const activeGame = reactive({
    id: '',
    url: ''
});

function toggleFullScreen() {
    const elem = document.documentElement;

    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            // ✅ iOS Safari 需要 `webkitRequestFullscreen()`
            elem.webkitRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            // ✅ iOS Safari 需要 `webkitExitFullscreen()`
            document.webkitExitFullscreen();
        }
    }
}

const restoreWindowSize = () => {
    if (isLandscapeScreen.value) {
        window.resizeTo(originalWidth.value, originalHeight.value);
        isLandscapeScreen.value = false;
    }
};

/** 選擇遊戲 */
const getGameEnterance = async () => {
    try {
        const { id } = route.query;
        router.replace({ path: window.location.pathname, query: {} });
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

            checkIframeOrientation(url);
        }
    } catch (err) {
        console.error(err);
    }
};

// step 1. 通知後端離開遊戲
// step 2. 離開後將遊戲幣轉回平台
const leaveGame = async () => {
    try {
        const params = {
            id: activeGame.id,
            gameType: uStore.deviceType,
            locale: 'zh-tw'
        };

        restoreWindowSize();
        // router.push('/play-now/lobby_test');
        await api.exchangeCoin();
        await api.leaveGame(params);

        console.log('已退出遊戲');
    } catch (err) {
        console.error(err);
    }
};

const checkIframeOrientation = (iframeURL) => {
    const url = new URL(iframeURL);
    const viewMode = url.searchParams.get('view_mode');
    if (viewMode === 'landscape') {
        isLandscapeScreen.value = true;
        const height =
            gameIframe.value.contentWindow.document.body.scrollHeight;
        const width = gameIframe.value.contentWindow.document.body.scrollWidth;

        // 橫向 寬高相反
        window.resizeTo(height, width);
    }
};

onMounted(async () => {
    await getGameEnterance();
});

onBeforeRouteLeave(async (to, from, next) => {
    const confirmLeave = confirm('確定要退出遊戲嗎？');
    if (confirmLeave) {
        await leaveGame();
        next();
    } else {
        next(false);
    }
});
</script>
<template>
    <div class="flex justify-center items-center h-full">
        <div
            class="w-dvw fixed top-0 backdrop-blur bg-white/20 flex justify-between p-2"
        >
            <RouterLink to="/lobby_test" class="bg-white rounded-xl px-2">
                回到大廳
            </RouterLink>
            <button type="button" class="bg-white rounded-xl p-1">
                <Expand class="h-4 w-4" @click="toggleFullScreen" />
            </button>
        </div>
        <iframe
            ref="gameIframe"
            :src="activeGame.url"
            frameborder="0"
            class="pt-10 w-dvw h-dvh"
        ></iframe>
    </div>
</template>
