<script setup>
// 遊戲列表的版型，首圖大(Capital)，其餘小
import {
    ref,
    shallowRef,
    computed,
    defineAsyncComponent,
    onMounted,
    onUnmounted
} from 'vue';
import GameCard from '@/components/data-display/GameCard';
import { fetchGameData } from '@/api/game/fetchGameData';
import { useAuthStore } from '@/stores/useAuthStore';
import { openSystemAlert } from '@/vue-hooks/useSystemAlert';
import { isSoundsOpen, gameStartSound } from '@/utils/soundsManager';
import { useLoading } from '@/vue-hooks/useLoading';
import { requestGameMoneyBack } from '@/api/member/wallet/requestGameMoneyBack';
import { myMoney } from '@/api/member/wallet/myMoney';
import { RotateCcw, Expand } from 'lucide-vue-next';
import { useMyCoins } from '@/vue-hooks/useMyCoins';

const authStore = useAuthStore();
const token = authStore.token;

const { money, fortuneMoney, updateCoins } = useMyCoins();

const emit = defineEmits(['gameLoading']);

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const props = defineProps({
    data: {
        type: Array,
        required: true
    }
});

const gameIframeUrl = ref(null);
const showGameIframe = ref(false);

const hasData = computed(() => props.data.length > 0);
const hasSecond = computed(() => props.data.length > 1);
const hasThird = computed(() => props.data.length > 2);
const hasMore = computed(() => props.data.length > 3);

const isInGame = ref(false);

const randomJackpot = () => {
    return Math.floor(Math.random() * 1000000);
};

const gameWindows = new Map();
const startGame = async (gameID) => {
    console.log('開啟遊戲喔！');
    console.log(
        '目前我有多少錢？ ',
        money.value,
        '多少幸運幣？',
        fortuneMoney.value
    );

    // 開始處理時設置 loading 狀態
    emit('gameLoading', true);

    try {
        const response = await fetchGameData(gameID, token);
        // console.log('fetchGameData API response: ', response);

        // 開啟遊戲
        if (response.status === 'ok' && response.data.url) {
            // console.log('game url 不為空，開啟遊戲');

            // 進入遊戲的提示音效
            if (isSoundsOpen.value) {
                gameStartSound.currentTime = 0;
                gameStartSound.play();
            }

            // 設定 iframe URL 並顯示遊戲 iframe
            gameIframeUrl.value = response.data.url;
            showGameIframe.value = true;
            isInGame.value = true;
        }

        // 彈出系統提示
        if (response.data.statusCode === -1) {
            // console.log('『系統錯誤，請聯繫客服人員』');
            openSystemAlert();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
        openSystemAlert();
    } finally {
        // 關閉 loading 並通知父組件
        emit('gameLoading', false);
    }
};

const returnToLobby = async () => {
    // 重置 iframe URL 和可見性
    gameIframeUrl.value = null;
    showGameIframe.value = false;
    isInGame.value = false;

    // 更新錢包餘額（已包含遊戲金錢回收和更新金額）
    try {
        await updateCoins();
    } catch (error) {
        console.error('更新金幣失敗:', error);
    }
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
    <div class="w-full h-full pt-[6px]">
        <!-- 遊戲視窗 -->
        <div
            v-if="showGameIframe"
            class="fixed inset-0 z-100 bg-black game-container"
        >
            <!-- iframe 控制欄 -->
            <div
                class="fixed left-0 top-0 z-[60] h-[48px] w-full bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a] flex items-center justify-between px-4 shadow-lg border-b border-[#3a3a3a]"
            >
                <button
                    @click="returnToLobby"
                    class="h-[32px] px-4 rounded-[20px] bg-white hover:bg-gray-100 text-gray-800 text-sm transition-all duration-300 flex items-center gap-2 shadow-sm border border-[#9b8b64]"
                >
                    <span>回到大廳</span>
                </button>
                <div class="flex items-center gap-4">
                    <!-- <RotateCcw
                        class="text-white cursor-pointer"
                        :class="{ 'rotate-90': isRotated }"
                        @click="toggleRotation"
                    /> -->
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
                    :src="gameIframeUrl"
                    class="game-iframe w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                    title="game-iframe"
                ></iframe>
            </div>
        </div>

        <!-- 遊戲列表 -->
        <div v-else>
            <!-- Section Capital: 1 大圖 + 2 兩小圖 -->
            <div
                v-if="hasData"
                class="section-capital w-full text-[#fafafa] flex justify-center items-start"
            >
                <div class="capital-card">
                    <button
                        @click="startGame(props.data[0].gameUrl)"
                        class="w-full h-full p-0 bg-transparent border-none"
                    >
                        <GameCard
                            :imgUrl="`${apiBaseUrl}/file/${props.data[0].imageH5}`"
                            :cardRadius="64"
                            favoriteBtnSize="big"
                            :id="props.data[0].id"
                            :isFavorite="props.data[0].isFavorite"
                            jackpotFontSize="big"
                            :jackpotCount="randomJackpot()"
                        />
                    </button>
                </div>
                <div v-if="hasSecond" class="small-cards-in-capital">
                    <div v-if="hasSecond" class="small-card">
                        <button
                            @click="startGame(props.data[1].gameUrl)"
                            class="w-full h-full p-0 bg-transparent border-none"
                        >
                            <GameCard
                                :imgUrl="`${apiBaseUrl}/file/${props.data[1].imageH5}`"
                                :cardRadius="42"
                                :id="props.data[1].id"
                                :isFavorite="props.data[1].isFavorite"
                                jackpotFontSize="small"
                                :jackpotCount="randomJackpot()"
                            />
                        </button>
                    </div>
                    <div v-if="hasThird" class="small-card mt-[12px]">
                        <button
                            @click="startGame(props.data[2].gameUrl)"
                            class="w-full h-full p-0 bg-transparent border-none"
                        >
                            <GameCard
                                :imgUrl="`${apiBaseUrl}/file/${props.data[2].imageH5}`"
                                :cardRadius="42"
                                :id="props.data[2].id"
                                :isFavorite="props.data[2].isFavorite"
                                jackpotFontSize="small"
                                :jackpotCount="randomJackpot()"
                            />
                        </button>
                    </div>
                </div>
            </div>
            <!-- Section List: 扣除前三個 items 的遊戲列表 -->
            <div v-if="hasMore" class="section-list">
                <div class="list-container">
                    <div
                        class="small-card"
                        v-for="(item, index) in props.data.slice(3)"
                        :key="item.id"
                    >
                        <button
                            @click="startGame(item.gameUrl)"
                            class="w-full h-full p-0 bg-transparent border-none"
                        >
                            <GameCard
                                :imgUrl="`${apiBaseUrl}/file/${item.imageH5}`"
                                :cardRadius="42"
                                :id="item.id"
                                :isFavorite="item.isFavorite"
                                jackpotFontSize="small"
                                :jackpotCount="randomJackpot()"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
button {
    cursor: pointer;
    display: block;
}

.section-capital {
    margin-bottom: 12px;
}

.capital-card {
    width: 240px;
    height: 240px;
    flex-shrink: 0;
}

.small-cards-in-capital {
    margin-left: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex-shrink: 0;
}

.section-list {
    width: 100%;
    padding: 0 12px;
}

.list-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    width: 100%;
}

.small-card {
    width: 112px;
    height: 112px;
    flex-shrink: 0;
}

@media screen and (min-width: 415px) and (max-width: 430px) {
    .capital-card {
        width: 240px;
        height: 240px;
    }

    .small-card {
        width: 112px;
        height: 112px;
    }
}

@media screen and (min-width: 391px) and (max-width: 414px) {
    .capital-card {
        width: 224px;
        height: 224px;
    }

    .small-card {
        width: 106px;
        height: 106px;
    }
}

@media screen and (max-width: 390px) {
    .capital-card {
        width: 214px;
        height: 214px;
    }

    .small-card {
        width: 100px;
        height: 100px;
    }
}

@media screen and (max-width: 375px) {
    .capital-card {
        width: 202px;
        height: 202px;
    }

    .small-card {
        width: 94px;
        height: 94px;
    }
}

@media screen and (max-width: 360px) {
    .capital-card {
        width: 196px;
        height: 196px;
    }

    .small-card {
        width: 88px;
        height: 88px;
    }
}

@media screen and (max-width: 320px) {
    .capital-card {
        width: 196px;
        height: 196px;
    }

    .small-card {
        width: 76px;
        height: 76px;
    }
}
</style>
