<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import { useLoading } from '@/composables/useLoading';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useTemplateRef,
    watch
} from 'vue';
import { ADInfo } from '@/api/ADList';
import Loading from '@/components/feedback/Loading.vue';
import Banner from '@/components/play-now/Banner';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import constant from '@/utils/constant';
import {
    isSoundsOpen,
    menuBtnSound,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';
import OpenChatButton from '../chat/OpenChatButton.vue';
import BannerGameList from '../gameList/BannerGameList.vue';
import GameList from '../gameList/GameList.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';
import OpenMoneyTree from '../moneyTree/openMoneyTree.vue';
import ADPopup from '../popup/ADPopup.vue';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
const emit = defineEmits(['componentLoaded', 'gameLoading', 'openChat']);

const gameContentRef = useTemplateRef('gameContentRef');
const searchAreaRef = useTemplateRef('searchAreaRef');
const providerMenuRefs = useTemplateRef('providerMenuRefs');
const { isLoggin } = useUserInfoStore();
const isTeleportLogoReady = ref(false);
const showGoTop = ref(false);
const chatStore = useChatServiceStore();
const { registerChild, setChildLoaded, setLoaded } = useLoading('main', emit);
const { openPopup } = useDynamicPopup();
const {
    // 主要狀態結構
    searchState,
    uiState,

    // 計算屬性和方法
    activeGameType,
    activeProvider,
    isInProviderMenu,
    currentSideMenu,
    currentGameList,
    hotGameList,
    isInIndex,
    initialize,
    handleSearch,
    isActive,
    scrollToTop,
    navigate,
    getAllGame,
    handleSidebarClick,

    // 向後相容
    isLoading,
    isSearch,
    isSearched,
    gameName,
    noSearchResult,
    originGameList,
    recentGameList,
    filterGameList,
    providerMenuList,
    activeTopTab
} = useGameManagement(gameContentRef, providerMenuRefs);

const ADs = ref([]);
const now = new Date();
const todayEnd = () => {
    const today = new Date();
    today.setHours(23, 59, 59, 999); // 當天的最後一毫秒
    return today;
};
const noShowAD = ref(
    localStorage.getItem('noShowAD')
        ? JSON.parse(localStorage.getItem('noShowAD')).noShow
        : false
);
const noShowADTimeStamp = {
    noShow: false,
    currentDate: todayEnd().toString()
};

const getADInfo = async () => {
    try {
        const result = await ADInfo();
        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            if (data?.length === 0 || !data) {
                return;
            } else {
                // 排序 & 過濾未開始或是已結束的活動
                ADs.value = data
                    .filter(
                        (event) =>
                            now >= new Date(event.start_time) &&
                            now <= new Date(event.end_time)
                    )
                    .sort((a, b) => {
                        if (a.sort !== b.sort) {
                            return a.sort - b.sort;
                        } else {
                            return a.sid - b.sid;
                        }
                    });
            }
        }
    } catch (err) {
        console.error(err);
    }
};

// 確認蓋板廣告狀態是否存入localStorage與確認本日不要再出現日期是否過期
const handleResetADStatus = () => {
    const ADInfo = JSON.parse(localStorage.getItem('noShowAD'));
    if (!localStorage.getItem('noShowAD')) {
        localStorage.setItem('noShowAD', JSON.stringify(noShowADTimeStamp));
        return;
    }
    if (now > new Date(ADInfo.currentDate)) {
        localStorage.setItem('noShowAD', JSON.stringify(noShowADTimeStamp));
    }
};
async function connectToChat() {
    try {
        await chatStore.restart(3);
    } catch (err) {
        console.error(err);
    }
}

async function connectToChat() {
    try {
        await chatStore.restart(3);
    } catch (err) {
        console.error(err);
    }
}

const searchContentHeight = computed(() => {
    // SearchBar高度 + header高度 + 底部按鈕安全區域
    const searchBarHeight = 160; // SearchBar組件高度
    const bottomSafeArea = 70; // 底部按鈕安全區域
    const hasNoResult = !searchState.hasResults;

    if (hasNoResult) {
        return searchBarHeight + bottomSafeArea + 30; // 270px
    }
    return searchBarHeight + bottomSafeArea; // 240px
});
let favoriteGameList = [];
const favoriteCount = ref(0);

const handleFavoriteCount = (count) => {
    favoriteCount.value = count;
};
const handleScroll = () => {
    if (isSearch.value && searchAreaRef.value) {
        showGoTop.value = searchAreaRef.value.scrollTop > 0;
    } else if (gameContentRef.value) {
        showGoTop.value = gameContentRef.value.scrollTop > 0;
    }
};

const handleScrollToTop = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    // 根據當前模式選擇正確的滾動目標;
    if (isSearch.value && searchAreaRef.value) {
        searchAreaRef.value.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        scrollToTop();
    }
};

onMounted(async () => {
    const isNewRegister = await initialize();
    handleResetADStatus();
    await getADInfo();

    await nextTick();
    if (document.querySelector('.header-logo')) {
        isTeleportLogoReady.value = true;
    }

    if (gameContentRef.value) {
        gameContentRef.value.addEventListener('scroll', handleScroll);
    }
    if (searchAreaRef.value) {
        searchAreaRef.value.addEventListener('scroll', handleScroll);
    }

    // 廣告 + 新手禮包
    if (!noShowAD.value && ADs.value.length !== 0) {
        openPopup(ADPopup, {
            ADsList: ADs.value,
            currentDate: noShowADTimeStamp,
            onClosed: () => {
                if (isNewRegister) {
                    openPopup(NewbieGiftPopup);
                }
            }
        });
    } else if (isNewRegister) {
        openPopup(NewbieGiftPopup);
    }
    await connectToChat();
    registerChild('banner');
    // initialize 完成後通知 loading 系統
    setLoaded();
});

// 監聽搜尋狀態變化，更新滾動事件監聽
watch(isSearch, async (newValue) => {
    await nextTick();
    showGoTop.value = false;
    if (newValue && searchAreaRef.value) {
        searchAreaRef.value.addEventListener('scroll', handleScroll);
    } else if (!newValue) {
        // 從搜尋模式返回大廳時，重新為gameContentRef添加滾動監聽
        if (gameContentRef.value) {
            gameContentRef.value.removeEventListener('scroll', handleScroll);
            gameContentRef.value.addEventListener('scroll', handleScroll);
            // 立即檢查當前滾動位置並更新showGoTop狀態
            showGoTop.value = gameContentRef.value.scrollTop > 0;
        }
    }
});

watch(
    () => chatStore.isConnected,
    async (newVal) => {
        if (!newVal && !isLoggin) return;
        await connectToChat();
    }
);

onBeforeUnmount(() => {
    if (gameContentRef.value) {
        gameContentRef.value.removeEventListener('scroll', handleScroll);
    }
    if (searchAreaRef.value) {
        searchAreaRef.value.removeEventListener('scroll', handleScroll);
    }
});
</script>
<template>
    <template v-if="isTeleportLogoReady">
        <Teleport to=".header-logo">
            <img
                src="@/assets/images/play-now/logo_mini.webp"
                class="h-10 max-w-32 cursor-pointer"
                alt=""
                @click="() => navigate('index')"
            />
        </Teleport>
    </template>
    <Banner v-show="!isSearch" @componentLoaded="setChildLoaded('banner')" />
    <SearchBar
        v-model:isSearch="isSearch"
        v-model:gameName="gameName"
        :is-empty="noSearchResult"
        :is-searched="isSearched"
        :is-in-provider-menu="isInProviderMenu"
        :go-back="() => navigate('back')"
        @search="handleSearch"
    />
    <div class="w-full px-2">
        <div
            v-if="isSearch"
            class="overflow-y-auto pb-32"
            :style="{ height: `calc(100vh - ${searchContentHeight}px)` }"
            ref="searchAreaRef"
        >
            <div class="flex items-center gap-x-4">
                <img src="@/assets/images/play-now/hot-game.png" alt="" />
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
        <div v-else class="w-full flex justify-between">
            <div
                class="sidebar-menu overflow-y-scroll pb-20"
                :style="{ height: 'calc(100vh - 400px)' }"
            >
                <ul class="flex flex-col gap-y-4">
                    <li
                        v-for="(provider, index) in currentSideMenu"
                        :key="`gameTypeIndex__${index}`"
                        ref="sidebarRefs"
                        class="sidebar-item bg text-gray-850 w-20 flex flex-col items-center border rounded-lg p-0.5 shadow-md cursor-pointer"
                        :class="[
                            isActive(provider)
                                ? 'bg-active text-[#CA3045]'
                                : 'bg text-gray-850'
                        ]"
                        @click="handleSidebarClick(provider)"
                    >
                        <img :src="provider.type_pic" alt="" class="h-8" />
                        <span class="tracking-wider">
                            {{ provider.type_name.toUpperCase() }}
                        </span>
                    </li>
                </ul>
            </div>
            <div
                class="game-content-area w-full flex-1 px-2 pb-8 overflow-y-scroll"
                :style="{ height: 'calc(100vh - 400px)' }"
                ref="gameContentRef"
            >
                <div :class="[isInProviderMenu ? 'sticky top-0 z-10' : '']">
                    <GameTopTab
                        v-model="activeTopTab"
                        :is-in-provide-menu="isInProviderMenu"
                        :scroll-to-top="scrollToTop"
                        :active-game-type="activeGameType.type"
                    />
                </div>
                <div ref="game-list-area" class="">
                    <!-- TODO V2.0製作 收藏遊戲 -->
                    <template
                        v-if="activeTopTab === constant.GameListTopTab.Collect"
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
                                <span class="text-gray-850">不分類遊戲</span>
                            </div>
                            <div>
                                {{ favoriteCount }}/{{
                                    constant.MaxRecentCount
                                }}
                            </div>
                        </div>
                        <GameList
                            :game-list="favoriteGameList"
                            :is-favorite-tab="true"
                            :active-game-type="activeGameType.type"
                            @update-favorite-count="handleFavoriteCount"
                        />
                    </template>
                    <!-- 最近遊戲 -->
                    <template
                        v-else-if="
                            activeTopTab === constant.GameListTopTab.Recent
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
                                <span class="text-gray-850">不分類遊戲</span>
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
                        v-else-if="activeTopTab === constant.GameListTopTab.Hot"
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
            </div>
        </div>
    </div>
    <template v-if="isInProviderMenu">
        <img
            src="@/assets/images/play-now/return.png"
            alt="onBack"
            class="h-8 w-8 cursor-pointer absolute left-2 bottom-20"
            @click="() => navigate('back')"
        />
    </template>
    <div
        class="flex flex-col items-end gap-y-4 absolute right-2 bottom-20 z-10"
    >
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
    <Loading v-show="isLoading" />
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

/* 確保滾動容器正常工作 */
.sidebar-menu,
.game-content-area {
    -webkit-overflow-scrolling: touch;
    /* iOS 優化 */
    overflow-scrolling: touch;
    /* 標準屬性 */
}

/* 確保滾動平滑 */
.sidebar-menu::-webkit-scrollbar,
.game-content-area::-webkit-scrollbar,
.overflow-y-auto::-webkit-scrollbar,
.overflow-y-scroll::-webkit-scrollbar {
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
