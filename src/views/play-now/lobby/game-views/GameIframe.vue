<script setup>
import {
    ref,
    shallowRef,
    computed,
    defineAsyncComponent,
    onMounted,
    onUnmounted
} from 'vue';
import { RotateCcw, Expand } from 'lucide-vue-next';
import { useMyCoins } from '@/vue-hooks/useMyCoins';
import { isSoundsOpen, gameStartSound } from '@/utils/soundsManager';

const props = defineProps({
    show: Boolean,
    url: String
});

const emit = defineEmits(['return']);

const { updateCoins } = useMyCoins();

const isInGame = ref(false);

const returnToLobby = async () => {
    emit('return');
};

// 裝置檢測
const deviceType = ref('desktop');
const isRotated = ref(false);

// 檢測裝置類型和功能支援
const checkDevice = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
        // 在手機上，遊戲容器應該占滿整個視窗
        const gameContainer = document.querySelector('.game-container');
        if (gameContainer) {
            gameContainer.style.width = '100vw';
            gameContainer.style.height = '100vh';
            gameContainer.style.position = 'fixed';
            gameContainer.style.top = '0';
            gameContainer.style.left = '0';
        }
    }
};

// 全螢幕控制
const isFullscreen = ref(false);

const toggleFullscreen = async () => {
    const gameContainer = document.querySelector('.game-container');

    try {
        if (!document.fullscreenElement) {
            await gameContainer.requestFullscreen();
            isFullscreen.value = true;
        } else {
            await document.exitFullscreen();
            isFullscreen.value = false;
        }
    } catch (error) {
        console.error('全螢幕切換失敗:', error);
        // 如果不支援全螢幕 API，可能需要提供替代方案
        alert('您的裝置或瀏覽器不支援全螢幕模式');
    }
};

// 監聽事件
onMounted(() => {
    checkDevice();

    // 監聽全螢幕變化
    document.addEventListener('fullscreenchange', () => {
        isFullscreen.value = !!document.fullscreenElement;
    });

    // 監聽視窗大小變化
    window.addEventListener('resize', checkDevice);

    window.addEventListener('popstate', () => {
        if (isInGame.value && window.location.pathname === '/play-now/lobby') {
            console.log('檢測到在遊戲中且返回大廳，關閉遊戲視窗');
            returnToLobby();
        }
    });
});

onUnmounted(() => {
    document.removeEventListener('fullscreenchange', () => {
        isFullscreen.value = !!document.fullscreenElement;
    });

    if (screen.orientation) {
        screen.orientation.removeEventListener('change', () => {
            isRotated.value = screen.orientation.type.includes('landscape');
        });
    }

    window.removeEventListener('resize', checkDevice);
    window.removeEventListener('popstate', handlePopState);
});
</script>
<template>
    <div v-if="show" class="fixed inset-0 z-100 bg-black game-container">
        <!-- iframe 控制欄 -->
        <div
            class="fixed left-0 top-0 z-[60] h-[48px] w-full bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a] flex items-center justify-between px-4 shadow-lg border-b border-[#3a3a3a]"
        >
            <button
                @click="$emit('return')"
                class="h-[32px] px-4 rounded-[20px] bg-white hover:bg-gray-100 text-gray-800 text-sm transition-all duration-300 flex items-center gap-2 shadow-sm border border-[#9b8b64]"
            >
                <span>回到大廳</span>
            </button>
            <div class="flex items-center gap-4">
                <Expand
                    class="text-white cursor-pointer"
                    @click="toggleFullscreen"
                />
            </div>
        </div>

        <!-- iframe 容器 -->
        <div
            class="fixed left-0 top-[48px] z-30 h-[calc(100vh-48px)] w-full bg-black"
        >
            <iframe
                :src="url"
                class="game-iframe w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                title="game-iframe"
            ></iframe>
        </div>
    </div>
</template>
