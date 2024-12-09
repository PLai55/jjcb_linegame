<script setup>
import { ref, onMounted } from 'vue';
import GameListCapitalTemplate from './templates/GameListCapitalTemplate';
import { myFavoriteGames } from '@/api/member/favorite-game/myFavoriteGames';
import { useAuthStore } from '@/stores/useAuthStore';

const gameData = ref([]);

const getGameList = async (token) => {
    try {
        const response = await myFavoriteGames(token);
        // console.log('myFavoriteGames API Response:', response);

        if (response.status === 'ok') {
            gameData.value = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    const authStore = useAuthStore();
    const token = authStore.token;
    getGameList(token);
});
</script>

<template>
    <!-- 最愛遊戲 -->
    <div class="max-w-[430px] w-full h-full pt-[20px]">
        <GameListCapitalTemplate v-if="gameData.length" :data="gameData" />
    </div>
</template>
