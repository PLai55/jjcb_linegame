<script setup>
import { ref, onMounted, watch } from 'vue';
import GameListCapitalTemplate from './templates/GameListCapitalTemplate';
// import GameListHorizontalTemplate from './templates/GameListHorizontalTemplate';
import { gameListByTypes } from '@/api/game/gameListByTypes';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();

const props = defineProps({
    typeID: {
        type: Number,
        required: true
    }
});

const gameData = ref([]);
const getGameList = async (typeID) => {
    try {
        const token = authStore.token;
        const response = await gameListByTypes(token, typeID);
        // console.log('gameListByTypes API Response:', response);

        if (response.status === 'ok') {
            gameData.value = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    // console.log('SingleTypeGames, typeID = ', props.typeID);
    getGameList(props.typeID);
});

watch(
    () => props.typeID,
    (newTypeID) => {
        // console.log('typeID changed to', newTypeID);
        getGameList(newTypeID);
    }
);
</script>

<template>
    <!-- 單類型遊戲 -->
    <div class="max-w-[430px] w-full h-full pt-[30px]">
        <!-- 首圖大圖的類型: 熱門/電子 -->
        <GameListCapitalTemplate
            v-if="(gameData.length && props.typeID === 1) || props.typeID === 2"
            :data="gameData"
        />

        <!-- 水平排版的類型: 棋牌/真人 -->
        <!-- 依照客戶圖片需求，改為一般的版型 -->
        <GameListCapitalTemplate
            v-if="(gameData.length && props.typeID === 3) || props.typeID === 4"
            :data="gameData"
        />
    </div>
</template>
