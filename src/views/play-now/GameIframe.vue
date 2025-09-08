<script setup>
import * as api from '@/api/game';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useOrientation } from '@/composables/useOrientation';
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
    useTemplateRef,
    nextTick
} from 'vue';
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();
const gameIframe = useTemplateRef('gameIframe');
const { showReminder } = useReminderPopup();

const { updateOrientation } = useOrientation();

const isMobile = computed(() => uStore.deviceType === 'mobile');
const originalWidth = ref(window.outerWidth);
const originalHeight = ref(window.outerHeight);
const isLandscapeScreen = ref(false);
const isInGame = ref(false);
const isRedirecting = ref(false);
const wakeLock = ref(null); // 螢幕長亮
const gameType = ref(null);

// 返回大廳
const dragging = ref(false);
const startX = ref(0);
const startY = ref(0);
const backtoLobbyDot = useTemplateRef('back-to-lobby-btn');
const originLeft = ref(0);
const originTop = ref(0);
const movedDistance = ref(0);
const DRAG_THRESHOLD = 8; // px - 超過視為拖曳
const SNAP_PADDING = 12; // 距離螢幕邊緣的間距

const setDotPosition = (left, top) => {
    const final = fitWithinViewport(left, top, backtoLobbyDot.value);
    console.log(backtoLobbyDot.value);
    backtoLobbyDot.value.style.left = final.left + 'px';
    backtoLobbyDot.value.style.top = final.top + 'px';
};

// 釋放時貼齊左右邊
const snapToEdge = (left, top) => {
    const w = window.innerWidth;
    const centerX = left + backtoLobbyDot.value.offsetWidth / 2;
    const toLeft = centerX <= w / 2;
    const targetLeft = toLeft
        ? SNAP_PADDING
        : w - backtoLobbyDot.value.offsetWidth - SNAP_PADDING;
    const final = fitWithinViewport(targetLeft, top, backtoLobbyDot.value);
    setDotPosition(final.left, final.top);
};

// 把位置限制在可視範圍內
function fitWithinViewport(left, top) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    let btn = backtoLobbyDot.value
        ? backtoLobbyDot.value
        : backtoLobbyDot.value;
    console.log(backtoLobbyDot.value);
    const maxLeft = w - btn.offsetWidth - SNAP_PADDING;
    const maxTop = h - btn.offsetHeight - SNAP_PADDING;
    const minLeft = SNAP_PADDING;
    const minTop = SNAP_PADDING;
    return {
        left: Math.min(Math.max(left, minLeft), maxLeft),
        top: Math.min(Math.max(top, minTop), maxTop)
    };
}

const applyInitialPosition = () => {
    const defaultLeft = '8px';
    const defaultTop = '8px';
    setDotPosition(defaultLeft, defaultTop);
};

const onPointerDown = (clientX, clientY) => {
    dragging.value = true;
    startX.value = clientX;
    startY.value = clientY;
    originLeft.value = backtoLobbyDot.value.offsetLeft;
    originLeft.value = backtoLobbyDot.value.offsetTop;
    movedDistance.value = 0;
    backtoLobbyDot.value.classList.add('dragging');
};

const onPointerMove = (clientX, clientY) => {
    if (!dragging.value) return;
    const dx = clientX - startX.value;
    const dy = clientY - startY.value;
    movedDistance.value += Math.sqrt(dx * dx + dy * dy);
    const newLeft = originLeft.value + dx;
    const newTop = originTop.value + dy;
    backtoLobbyDot.value.style.left = newLeft + 'px';
    backtoLobbyDot.value.style.top = newTop + 'px';
};

const onPointerUp = (clientX, clientY) => {
    console.log(backtoLobbyDot.value);
    if (!dragging.value) return;
    dragging.value = false;
    backtoLobbyDot.value.remove('dragging');

    const dx = clientX - startX.value;
    const dy = clientY - startY.value;
    const totalMove = Math.sqrt(dx * dx + dy * dy);

    // 如果移動小於閾值，視為點擊（toggle menu）
    if (totalMove < DRAG_THRESHOLD) {
    } else {
        snapToEdge(
            backtoLobbyDot.value.offsetLeft,
            backtoLobbyDot.value.offsetTop
        );
    }
};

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
    await nextTick(() => {
        console.log(backtoLobbyDot.value);
        // touch event wrapper
        backtoLobbyDot.value.addEventListener(
            'touchstart',
            (e) => {
                const t = e.touches[0];
                onPointerDown(t.clientX, t.clientY, backtoLobbyDot.value);
                console.log('moving...');
            },
            { passive: true }
        );

        window.addEventListener(
            'touchmove',
            (e) => {
                if (!dragging.value) return;
                const t = e.touches[0];
                // 防止頁面滾動時影響小白點
                e.preventDefault(); // 因為 assistive 設了 touch-action:none，這裡可安全 preventDefault
                onPointerMove(t.clientX, t.clientY, backtoLobbyDot.value);
            },
            { passive: false }
        );

        window.addEventListener('touchend', (e) => {
            if (!dragging.value) return;
            // 使用 changedTouches 取得最後位置
            const t = e.changedTouches[0] || (e.touches && e.touches[0]);
            const cx = t ? t.clientX : startX;
            const cy = t ? t.clientY : startY;
            onPointerUp(cx, cy, backtoLobbyDot.value);
        });
        // mouse support for desktop testing
        backtoLobbyDot.value.addEventListener('mousedown', (e) => {
            e.preventDefault();
            onPointerDown(e.clientX, e.clientY, backtoLobbyDot.value);
        });
        window.addEventListener('mousemove', (e) => {
            if (!dragging) return;
            onPointerMove(e.clientX, e.clientY, backtoLobbyDot.value);
        });
        window.addEventListener('mouseup', (e) => {
            if (!dragging) return;
            onPointerUp(e.clientX, e.clientY, backtoLobbyDot.value);
        });

        applyInitialPosition();
    });
});

onUnmounted(() => {
    releaseWakeLock();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
});

onBeforeRouteLeave(async (to, from, next) => {
    const { isReLogin } = storeToRefs(useUserInfoStore());

    if (isRedirecting.value || isReLogin.value) {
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

// 處理手機板返回鍵可以任意移動
</script>
<template>
    <div class="flex justify-center items-center relative">
        <div
            v-if="isMobile"
            class="back-to-lobby-btn absolute z-10 portrait:left-2 portrait:top-2 landscape:left-2 landscape:top-2"
            ref="back-to-lobby-btn"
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
