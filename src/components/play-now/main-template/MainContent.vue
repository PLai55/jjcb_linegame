<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import { nextTick, onMounted, ref, useTemplateRef } from 'vue';

import Banner from '@/components/play-now/Banner';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import constant from '@/utils/constant';
import BannerGameList from '../gameList/BannerGameList.vue';
import GameList from '../gameList/GameList.vue';
import GameSideBar from '../gameList/GameSideBar.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';

const emit = defineEmits(['componentLoaded', 'gameLoading']);

const scrollParent = useTemplateRef('scrollParent');
const providerMenuRefs = useTemplateRef('providerMenuRefs');

const isTeleportLogoReady = ref(false);

const { registerChild, setChildLoaded } = useLoading('main', emit);
const { open } = usePoup(); // 修正拼寫: usePopup

const {
    isSearch,
    gameName,
    noSearchResult,
    gameList,
    recentGameList,
    filterGameList,
    providerMenuList,
    activeGameType,
    activeProvider,
    activeTopTab,
    isInProviderMenu,
    currentSideMenu,
    currentGameList,
    initialize,
    handleSearch,
    scrollToTop,
    goBack,
    getAllGame
} = useGameManagement(scrollParent, providerMenuRefs);

registerChild('banner');

onMounted(async () => {
    const isNewRegister = await initialize();
    if (isNewRegister) {
        open(NewbieGiftPopup);
    }

    await nextTick();
    if (document.querySelector('.header-logo')) {
        isTeleportLogoReady.value = true;
    }
});

defineExpose({ scrollToTop, scrollParent });
</script>
<template>
    <template v-if="isTeleportLogoReady">
        <Teleport to=".header-logo">
            <img
                src="@/assets/images/play-now/logo_mini.webp"
                class="h-10 max-w-32 cursor-pointer"
                alt=""
                @click="goBack"
            />
        </Teleport>
    </template>
    <div
        class="main-scroll-area w-full h-full overflow-x-hidden scroll-smooth"
        ref="scrollParent"
    >
        <Banner @componentLoaded="setChildLoaded('banner')" />
        <div class="w-full px-2 pb-20">
            <SearchBar
                v-model:isSearch="isSearch"
                v-model:gameName="gameName"
                :is-empty="noSearchResult"
                @search="handleSearch"
            />

            <template v-if="isSearch">
                <div>
                    <div class="flex items-center gap-x-4">
                        <img
                            src="@/assets/images/play-now/hot-game.png"
                            alt=""
                        />
                        <span class="text-gray-850">
                            {{ noSearchResult ? '熱門遊戲' : '不分類遊戲' }}
                        </span>
                    </div>
                    <GameList
                        :game-list="gameList"
                        :filter-list="filterGameList"
                        :is-search="isSearch"
                    />
                </div>
            </template>
            <template v-else>
                <div class="w-full flex">
                    <div>
                        <GameSideBar
                            v-model="activeGameType"
                            :menu="currentSideMenu"
                        />
                    </div>
                    <div class="w-full overflow-auto px-2">
                        <div class="w-full">
                            <GameTopTab v-model="activeTopTab" />
                        </div>
                        <!-- TODO V2.0製作 收藏遊戲 -->
                        <template
                            v-if="
                                activeTopTab === constant.GameListTopTab.Recent
                            "
                        >
                            <GameList :game-list="recentGameList" />
                        </template>
                        <template
                            v-else-if="
                                activeTopTab === constant.GameListTopTab.Collect
                            "
                        >
                            <div class="py-2 flex flex-col items-center">
                                <img
                                    src="@/assets/images/play-now/game.png"
                                    alt="Game"
                                    class="w-20"
                                />
                                <span class="text-gray-450">敬請期待</span>
                            </div>
                        </template>
                        <template v-else>
                            <GameList :game-list="currentGameList" />
                        </template>
                        <hr class="my-2" />
                        <div v-show="!isInProviderMenu">
                            <BannerGameList
                                v-for="(provider, index) in providerMenuList"
                                :menu="provider"
                                :key="`providerMenuIndex__${index}`"
                                ref="providerMenuRefs"
                                @select="
                                    (newProvider) =>
                                        (activeProvider = {
                                            ...newProvider
                                        })
                                "
                                @select-all="getAllGame"
                            />
                        </div>
                    </div>
                    <template v-if="isInProviderMenu">
                        <Teleport to=".game-menu-back">
                            <img
                                src="@/assets/images/play-now/return.png"
                                alt="onBack"
                                class="h-8 w-8 cursor-pointer"
                                @click="goBack"
                            />
                        </Teleport>
                    </template>
                </div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.main-scroll-area {
    overflow-y: auto;
    scrollbar-width: none;
    /* Firefox */
    -webkit-overflow-scrolling: touch;
    /* iOS 滾動優化 */
}

/* iOS/Safari 隱藏 scrollbar */
.main-scroll-area::-webkit-scrollbar {
    display: none;
}
</style>
