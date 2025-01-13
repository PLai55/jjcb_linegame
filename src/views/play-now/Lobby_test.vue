<script setup>
import { onMounted, ref, watch } from 'vue';
import LobbyHeader from './lobby/main-template/LobbyHeader';
import MainContent from './lobby/main-template/MainContent_test';
import LobbyFooter from './lobby/main-template/LobbyFooter';
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/vue-hooks/useLoading';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');

registerChild('header');
registerChild('main');
registerChild('footer');

const loading = ref(true);
const gameLoading = ref(false);

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

const handleGameLoading = (value) => {
    gameLoading.value = value;
};
</script>

<template>
    <div class="lobby-wrapper">
        <LobbyHeader @componentLoaded="setChildLoaded('header')" />
        <!-- <div class="flex gap-x-5 w-full overflow-auto">
            <div v-for="game in gameList" :key="game.id">
                <div class="w-44 h-44 cursor-pointer">
                    <a @click="activeGame = game.id">
                        <img :src="game.image" alt="" />
                    </a>
                </div>
            </div>
        </div>
        <div>{{ activeGame }}</div> -->
        <MainContent
            @componentLoaded="setChildLoaded('main')"
            @gameLoading="handleGameLoading"
        />
        <LobbyFooter @componentLoaded="setChildLoaded('footer')" />
    </div>
</template>

<style scoped>
.lobby-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    /* max-width: 430px; */
    background-image: url('@/assets/images/play-now/lobby-background.png');
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
}

body::-webkit-scrollbar {
    display: none; /* 隱藏滾動條 (僅適用於 Webkit 瀏覽器，如 Chrome、Safari) */
}
</style>
