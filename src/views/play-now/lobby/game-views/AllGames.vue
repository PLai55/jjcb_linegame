<script setup>
import { ref, onMounted } from 'vue';
import GameCardsSlider from '../components/games/GameCardsSlider';
// import BandAidCard from '../components/games/BandAidCard';
import Divider from '@/components/visuals/Divider';
import GameListCapitalTemplate from './templates/GameListCapitalTemplate';
import { gameListAllTypes } from '@/api/game/gameListAllTypes';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const gameData = ref([]);

const getGameList = async () => {
    try {
        const token = authStore.token;
        const response = await gameListAllTypes(token);
        // console.log('gameListAllTypes API Response:', response);

        if (response.status === 'ok') {
            gameData.value = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    getGameList();
});
</script>

<template>
    <!-- 全部遊戲 -->
    <div class="max-w-[430px] w-full h-full">
        <GameCardsSlider />
        <!-- <BandAidCard /> -->
        <Divider :title="`全部遊戲`" class="mb-[24px] mt-[-50px]" />
        <GameListCapitalTemplate
            v-if="gameData.length"
            :data="gameData"
            @gameLoading="(value) => $emit('gameLoading', value)"
        />
    </div>
</template>
