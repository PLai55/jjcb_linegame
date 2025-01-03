<script setup>
import { ref, watch } from 'vue';
import LobbyHeader from './lobby/main-template/LobbyHeader';
import MainContent from './lobby/main-template/MainContent';
import LobbyFooter from './lobby/main-template/LobbyFooter';
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/vue-hooks/useLoading';
import ContributionInfo from './lobby/nav-views/mine/my-profile/ContributionInfo.vue';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');

registerChild('header');
registerChild('main');
registerChild('footer');

const showContributionInfo = ref(false);
const closeContributionInfo = () => {
    showContributionInfo.value = false;
};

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
    <div
        class="lobby-wrapper max-w-[430px] w-full h-full overflow-hidden relative flex flex-col items-center text-center mx-auto my-0"
    >
        <LobbyHeader
            @componentLoaded="setChildLoaded('header')"
            @openContributionInfo="showContributionInfo = true"
        />

        <MainContent
            @componentLoaded="setChildLoaded('main')"
            @gameLoading="handleGameLoading"
        />
        <LobbyFooter @componentLoaded="setChildLoaded('footer')" />
        <ContributionInfo
            :isOpen="showContributionInfo"
            :onClick="closeContributionInfo"
        />
    </div>
    <Loading v-if="loading || gameLoading" />
</template>

<style scoped>
.lobby-wrapper {
    background-image: url('@/assets/images/play-now/lobby-background.png');
    margin: 0 auto;
    background-size: 100% auto;
    background-repeat: no-repeat;
    background-position: center calc(100% - 80px);
}
</style>
