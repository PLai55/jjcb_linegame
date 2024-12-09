<script setup>
import { ref, onMounted, watch } from 'vue';
import LobbyHeader from './lobby/main-template/LobbyHeader';
import MainContent from './lobby/main-template/MainContent';
import LobbyFooter from './lobby/main-template/LobbyFooter';
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/vue-hooks/useLoading';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');

registerChild('header');
registerChild('main');
registerChild('footer');

const loading = ref(true);
watch(isLoaded, (newValue) => {
    if (newValue) {
        // 所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});
</script>

<template>
    <div
        class="lobby-wrapper max-w-[430px] w-full h-full overflow-hidden bg-[#fff8e4] relative flex flex-col items-center text-center mx-auto my-0"
    >
        <LobbyHeader @componentLoaded="setChildLoaded('header')" />

        <MainContent @componentLoaded="setChildLoaded('main')" />
        <div class="absolute bottom-[124px] left-0 w-full h-[20px] z-40">
            <img src="@/assets/images/play-now/lobby-bg.png" alt="" />
        </div>
        <LobbyFooter @componentLoaded="setChildLoaded('footer')" />
    </div>
    <Loading v-if="loading" />
</template>

<style scoped>
.lobby-wrapper {
    margin: 0 auto;

    background-image: url('@/assets/images/play-now/lobby-bg.png');
    background-size: 100% auto;
    background-repeat: no-repeat;
    background-position: center calc(100% - 80px);
}
</style>
