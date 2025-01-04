<script setup>
// 遊戲列表的版型，首圖大(Capital)，其餘小
import { ref, shallowRef, computed, defineAsyncComponent } from 'vue';
import GameCard from '@/components/data-display/GameCard';
import { fetchGameData } from '@/api/game/fetchGameData';
import { useAuthStore } from '@/stores/useAuthStore';
import { openSystemAlert } from '@/vue-hooks/useSystemAlert';
import { isSoundsOpen, gameStartSound } from '@/utils/soundsManager';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['gameLoading']);

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const props = defineProps({
    data: {
        type: Array,
        required: true
    }
});

const hasData = computed(() => props.data.length > 0);
const hasSecond = computed(() => props.data.length > 1);
const hasThird = computed(() => props.data.length > 2);
const hasMore = computed(() => props.data.length > 3);

const randomJackpot = () => {
    return Math.floor(Math.random() * 1000000);
};

const startGame = async (gameID) => {
    const authStore = useAuthStore();
    const token = authStore.token;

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

            // 設定新視窗參數
            const windowWidth = 430;
            const windowHeight = 900;
            const left = (screen.width - windowWidth) / 2;
            const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;

            // 用新視窗開啟遊戲
            window.open(response.data.url, '_blank', options);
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
</script>

<template>
    <div class="w-full h-full pt-[6px]">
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
