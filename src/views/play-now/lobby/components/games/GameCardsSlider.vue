<script setup>
import { ref, onMounted, computed } from 'vue';
import { Carousel3d, Slide } from 'vue3-carousel-3d';
import TopGamesCard from './TopGamesCard.vue';
import { popularGameList } from '@/api/game/popularGameList';
import { newGameList } from '@/api/game/newGameList';
import { useAuthStore } from '@/stores/useAuthStore';
import GameIframe from '@/views/play-now/lobby/game-views/GameIframe.vue';
import { useMyCoins } from '@/vue-hooks/useMyCoins';

const authStore = useAuthStore();

const { updateCoins } = useMyCoins();

const showGameIframe = ref(false);
const gameIframeUrl = ref(null);

// 設置四個輪播，將左側 item隱藏透明，以利快速修復 carousel-3d 在兩個 item 輪播時的問題
const topGames = ref([
    { title: '最受歡迎', games: [] },
    { title: '最新遊戲', games: [] },
    { title: '最受歡迎', games: [] },
    { title: '最新遊戲', games: [] }
]);

const openGame = (url) => {
    gameIframeUrl.value = url;
    showGameIframe.value = true;
};

const closeGame = async () => {
    gameIframeUrl.value = null;
    showGameIframe.value = false;
    try {
        await updateCoins();
    } catch (error) {
        console.error('更新金幣失敗:', error);
    }
};

const getPopularGamesData = async () => {
    try {
        const token = authStore.token;
        const response = await popularGameList(token);
        // console.log('popularGameList API Response:', response);

        if (response.status === 'ok') {
            topGames.value[0].games = response.data.list;
            topGames.value[2].games = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const getNewGamesData = async () => {
    try {
        const token = authStore.token;
        const response = await newGameList(token);
        // console.log('newGameList API Response:', response);

        if (response.status === 'ok') {
            topGames.value[1].games = response.data.list;
            topGames.value[3].games = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    getPopularGamesData();
    getNewGamesData();
});

const hasData = (category) => {
    return category.games.length > 0;
};
</script>

<template>
    <div class="game-slider w-full h-auto">
        <carousel-3d
            :count="3"
            :display="3"
            :controls-visible="false"
            startIndex="0"
            :loop="true"
        >
            <slide
                v-for="(category, index) in topGames"
                :index="index"
                :key="index"
            >
                <div v-if="hasData(category)">
                    <TopGamesCard
                        :title="category.title"
                        :data="category.games"
                        @startGame="openGame"
                    />
                </div>
            </slide>
        </carousel-3d>
    </div>
    <GameIframe
        :show="showGameIframe"
        :url="gameIframeUrl"
        @return="closeGame"
    />
</template>

<style scoped>
.game-slider {
    width: calc(100% + 32px);
    position: relative;
    left: -16px;
}
.carousel-3d-container {
    /* 設定輪播高度 */
    height: 400px !important;
    margin-top: -12px !important;
    width: 100%;
    padding-left: 0;
    padding-right: 0;
}

.carousel-3d-slider .left-1 {
    width: 100% !important;
    opacity: 0 !important;
}

.carousel-3d-slider .current {
    width: calc(100% + 32px) !important;
    position: relative;
    left: -16px;
}

.carousel-3d-slider .right-1 {
    width: 100% !important;
    opacity: 0.5 !important;
}

.carousel-3d-slider {
    width: 100%;
    margin-top: -100px;
}

.carousel-3d-slide {
    /* 設定輪播高度 */
    height: 400px !important;
    background-color: transparent;
    border: none;
}

/* .carousel-3d-container {
    .carousel-3d-slide {
        padding: 20px;

        .title {
            font-size: 22px;
        }
    }
} */
</style>
