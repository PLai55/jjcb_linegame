<script setup>
import * as api from '@/api/v1/game/game';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { onMounted, reactive, useTemplateRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();

const gameIframe = useTemplateRef('gameIframe');
const activeGame = reactive({
    id: '',
    url: ''
});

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
            await api.enterGame();
            activeGame.id = id;
            activeGame.url = url;

            console.log(activeGame);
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

        // 暫時使用的彈窗功能
        const result = confirm('確定要返回大廳嗎？');

        if (result) {
            await api.leaveGame(params);
            await api.exchangeCoin();
            router.push('lobby_test');
        }
    } catch (err) {
        console.error(err);
    }
};

const checkIframeOrientation = (iframeURL) => {
    const url = new URL(iframeURL);
    const viewMode = url.searchParams.get('view_mode');
    if (viewMode === 'landscape') {
    } else if (viewMode === 'portrait') {
    }
};

onMounted(() => {
    getGameEnterance();
});
</script>
<template>
    <div class="flex relatieve justify-center items-center h-full">
        <div class="w-full absolute top-0 backdrop-blur bg-white/30 flex p-2">
            <button
                type="button"
                class="bg-white rounded-xl px-2"
                @click="leaveGame"
            >
                回到大廳
            </button>
        </div>
        <iframe
            ref="gameIframe"
            :src="activeGame.url"
            height="100%"
            width="100%"
            frameborder="0"
            class="-my-4"
        ></iframe>
    </div>
</template>
