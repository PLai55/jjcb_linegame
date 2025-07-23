<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

import Banner from '@/components/play-now/Banner';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import OpenChatButton from '../chat/OpenChatButton.vue';
import BannerGameList from '../gameList/BannerGameList.vue';
import GameList from '../gameList/GameList.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';
import OpenMoneyTree from '../moneyTree/openMoneyTree.vue';

const emit = defineEmits(['componentLoaded', 'gameLoading', 'openChat']);

const scrollParent = useTemplateRef('scrollParent');
const providerMenuRefs = useTemplateRef('providerMenuRefs');
const sidebarRefs = useTemplateRef('sidebarRefs');

const isTeleportLogoReady = ref(false);
const showGoTop = ref(false);

const { registerChild, setChildLoaded, setLoaded } = useLoading('main', emit);
const { open } = usePoup();
const {
    isSearch,
    isSearched,
    gameName,
    noSearchResult,
    originGameList,
    recentGameList,
    filterGameList,
    providerMenuList,
    activeGameType,
    activeProvider,
    activeTopTab,
    isInProviderMenu,
    currentSideMenu,
    currentGameList,
    hotGameList,
    isInIndex,
    initialize,
    handleSearch,
    isActive,
    scrollToTop,
    goBack,
    goIndex,
    getAllGame,
    handleSidebarClick
} = useGameManagement(scrollParent, providerMenuRefs, sidebarRefs);

const handleScroll = () => {
    if (scrollParent.value) {
        showGoTop.value = scrollParent.value.scrollTop > 0;
    }
};

const handleScrollToTop = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    scrollToTop();
};

onMounted(async () => {
    const isNewRegister = await initialize();
    if (isNewRegister) {
        open(NewbieGiftPopup);
    }

    await nextTick();
    if (document.querySelector('.header-logo')) {
        isTeleportLogoReady.value = true;
    }

    if (scrollParent.value) {
        scrollParent.value.addEventListener('scroll', handleScroll);
    }
    registerChild('banner');

    // initialize 完成後通知 loading 系統
    setLoaded();
});

onBeforeUnmount(() => {
    scrollParent.value.removeEventListener('scroll', handleScroll);
});
</script>
<template>
    <template v-if="isTeleportLogoReady">
        <Teleport to=".header-logo">
            <img
                src="@/assets/images/play-now/logo_mini.webp"
                class="h-10 max-w-32 cursor-pointer"
                alt=""
                @click="goIndex"
            />
        </Teleport>
    </template>
    <div class="w-full h-full flex flex-col overflow-y-auto" ref="scrollParent">
        <Banner
            v-show="!isSearch"
            @componentLoaded="setChildLoaded('banner')"
        />
        <div class="w-full px-2 pb-20">
            <SearchBar
                v-model:isSearch="isSearch"
                v-model:gameName="gameName"
                :is-empty="noSearchResult"
                :is-searched="isSearched"
                :is-in-provider-menu="isInProviderMenu"
                :go-back="goBack"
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
                            {{
                                isSearched && !noSearchResult
                                    ? '不分類遊戲'
                                    : '熱門遊戲'
                            }}
                        </span>
                    </div>
                    <GameList
                        :game-list="originGameList"
                        :filter-list="filterGameList"
                        :is-search="isSearch"
                    />
                </div>
            </template>
            <template v-else>
                <div class="w-full h-full flex justify-between">
                    <div
                        class="sidebar-menu sticky top-0 h-[400px] overflow-y-auto pb-10"
                    >
                        <ul class="flex flex-col gap-y-4">
                            <li
                                v-for="(provider, index) in currentSideMenu"
                                :key="`gameTypeIndex__${index}`"
                                ref="sidebarRefs"
                                class="bg text-gray-850 w-20 flex flex-col items-center border rounded-lg p-0.5 shadow-md cursor-pointer"
                                :class="[
                                    isActive(provider)
                                        ? 'bg-active text-[#CA3045]'
                                        : 'bg text-gray-850'
                                ]"
                                @click="handleSidebarClick(provider)"
                            >
                                <img
                                    :src="provider.type_pic"
                                    alt=""
                                    class="h-8"
                                />
                                <span class="tracking-wider">
                                    {{ provider.type_name.toUpperCase() }}
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div
                        class="game-content-area w-full flex-1 px-2 h-full overflow-auto"
                    >
                        <div class="sticky top-0 z-10">
                            <GameTopTab
                                v-model="activeTopTab"
                                :is-in-provide-menu="isInProviderMenu"
                                :scroll-to-top="scrollToTop"
                                :active-game-type="activeGameType.type"
                            />
                        </div>
                        <div
                            class="game-list-area top-14 h-full overflow-y-auto"
                        >
                            <!-- TODO V2.0製作 收藏遊戲 -->
                            <template
                                v-if="
                                    activeTopTab ===
                                    constant.GameListTopTab.Collect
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
                            <!-- 最近遊戲 -->
                            <template
                                v-else-if="
                                    activeTopTab ===
                                    constant.GameListTopTab.Recent
                                "
                            >
                                <div
                                    v-if="!isInProviderMenu"
                                    class="flex justify-between items-center py-2"
                                >
                                    <div class="flex items-center gap-x-2">
                                        <img
                                            src="@/assets/images/play-now/hot-game.png"
                                            alt="Game"
                                        />
                                        <span class="text-gray-850">
                                            不分類遊戲
                                        </span>
                                    </div>
                                    <div>
                                        {{ recentGameList.length }}/{{
                                            constant.MaxRecentCount
                                        }}
                                    </div>
                                </div>
                                <GameList :game-list="recentGameList" />
                            </template>

                            <!-- 熱門遊戲 -->
                            <template
                                v-else-if="
                                    activeTopTab === constant.GameListTopTab.Hot
                                "
                            >
                                <GameList :game-list="hotGameList" />
                            </template>

                            <!-- 其他分類 -->
                            <template v-else>
                                <GameList :game-list="currentGameList" />
                            </template>
                            <hr class="my-2" />
                            <div v-show="!isInProviderMenu">
                                <BannerGameList
                                    v-for="(
                                        provider, index
                                    ) in providerMenuList"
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
                    </div>
                </div>
            </template>
        </div>
    </div>
    <template v-if="isInProviderMenu">
        <img
            src="@/assets/images/play-now/return.png"
            alt="onBack"
            class="h-8 w-8 cursor-pointer absolute left-2 bottom-20"
            @click="goBack"
        />
    </template>
    <div class="flex flex-col items-end gap-y-4 absolute right-2 bottom-20">
        <div class="flex flex-col gap-y-4 items-end" v-show="isInIndex">
            <OpenMoneyTree />
            <OpenChatButton @open-chat="emit('openChat')" />
        </div>
        <img
            v-show="showGoTop"
            class="cursor-pointer h-8 w-8"
            src="@/assets/images/play-now/gotop.webp"
            alt="GO TOP"
            @click="handleScrollToTop"
        />
    </div>
</template>

<style scoped>
.main-scroll-area {
    overflow-y: auto;
    scrollbar-width: none;
    /* Firefox */
    -webkit-overflow-scrolling: touch;
    /* iOS Safari 優化 */
    position: relative;
    transform: translateZ(0);
}

/* iOS/Safari 隱藏 scrollbar */
.main-scroll-area::-webkit-scrollbar {
    display: none;
}

.bg {
    background: linear-gradient(180deg, #ffffff 0%, #fff2e3 100%);
}

.bg-active {
    background: linear-gradient(180deg, #ffffff 0%, #ffdede 100%);
}

::-webkit-scrollbar {
    display: none;
}
</style>
