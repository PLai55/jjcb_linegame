<script setup>
import * as api from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Banner from '@/components/play-now/Banner';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';

import { useGameList } from '@/composables/useGameList';
import { useLocalStorage } from '@/composables/useLocalStorage';
import BannerGameList from '../gameList/BannerGameList.vue';
import GameList from '../gameList/GameList.vue';
import GameSideBar from '../gameList/GameSideBar.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const { open } = usePoup();
const { myVIPLevel } = useGameList();
const { officialProfile } = storeToRefs(useUserInfoStore());

const scrollParent = useTemplateRef('scrollParent');
const providerMenuRefs = useTemplateRef('providerMenuRefs');

const isLoading = ref(false);

const activeGameType = ref({
    level: 1, //選單層級
    type: constant.GameType.All,
    type_name: ''
});

const activeProvider = ref({
    provider_name: null,
    type: null
});

const activeTopTab = ref(0);
const gameName = ref(''); // 搜尋遊戲名稱
const gameList = ref([]); // 遊戲列表
const recentGameList = ref([]);

const sideMenuList = ref([]); // 側邊選單
const filterGameList = ref([]); // 搜尋結果
const noSearchResult = ref(true); // 搜尋結果是否為空

const providerMenuList = ref([]); // 大圖分類選單

const isSearch = ref(false);

const isInProviderMenu = computed(() =>
    Object.values(activeProvider.value).some((v) => v !== null)
);

const currentSideMenu = computed(() => {
    // 非全部類型時，取對應 provider menu
    if (isInProviderMenu.value) {
        const providerMenu = providerMenuList.value.find(
            (item) => item.type === activeProvider.value.type
        );
        if (providerMenu) {
            const list = providerMenu.list.map((menu) => ({
                sort: menu.sort,
                state: menu.state,
                type: menu.type,
                type_name: menu.provider_name,
                type_pic: menu.logo_pic,
                menuLevel: 2,
                style: 'w-16'
            }));
            return list;
        }
    }
    // 預設側邊欄
    return sideMenuList.value;
});

const currentGameList = computed(() => {
    if (activeGameType.value.type === constant.GameType.Hot) {
        return gameList.value.sort((a, b) => a.hot - b.hot);
    }
    if (activeGameType.value.type === constant.GameType.Experience) {
        return gameList.value.filter(
            (g) => g.type === constant.GameType.Experience
        );
    }

    return gameList.value;
});

const scrollToTop = () => {
    if (scrollParent.value) {
        scrollParent.value.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};
defineExpose({ scrollToTop });

const handleSearch = () => {
    noSearchResult.value = false;
    if (!gameName.value) {
        filterGameList.value = gameList.value;
        return;
    }
    const keyword = gameName.value.toLowerCase();
    const filtered = gameList.value.filter((g) =>
        g.name.toLowerCase().includes(keyword)
    );

    if (!filtered.length) {
        noSearchResult.value = true;
    }

    filterGameList.value = filtered;
};

const getGameList = async (type = constant.GameType.All, provider = '') => {
    showLoading();
    try {
        const params = {
            type: type, // 預設類別: 全部
            provider: provider.toLowerCase(),
            page: 1,
            size: 100
        };
        const result = await api.getGameList(params);

        const { data } = result.data;

        const sortList =
            data?.sort((a, b) => {
                // 先判斷自己VIP是否小於2， 小於2就以免費遊戲優先
                if (myVIPLevel.value < 2) {
                    if (a.is_free !== b.is_free) {
                        return b.is_free - a.is_free;
                    }
                    // 再以VIP要求等級排序
                    if (a.vip !== b.vip) {
                        return a.vip - b.vip;
                    }
                }

                // 再以後端設定的優先度排序
                if (a.sort !== b.sort) {
                    return b.sort - a.sort;
                }

                // 最後以ID排序 固定列表 避免位置變動
                return a.id.localeCompare(b.id);
            }) || [];
        gameList.value = sortList;
        filterGameList.value = sortList;
    } catch (err) {
        console.error(err);
    } finally {
        scrollToTop();
        hideLoading();
    }
};

// 是否有首儲過
const getChargeStatus = async () => {
    try {
        const result = await first();
        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            officialProfile.value.isFirstCharge = data.status;
        }
    } catch (err) {
        console.error(err);
    }
};

const getSidebarMenu = async () => {
    try {
        const resp = await api.listGameType();

        const { code, data } = resp.data;
        if (code !== constant.ResponseCode.Success) {
            return;
        }

        sideMenuList.value = data.sort((a, b) => a.sort - b.sort);
    } catch (err) {
        console.error(err);
    }
};

const getGameProvider = async () => {
    try {
        const resp = await api.listProvider();
        const { code, data } = resp.data;
        if (code !== constant.ResponseCode.Success) {
            return;
        }

        const getSideMenuData = (type) => {
            const m = sideMenuList.value.find((g) => g.type === type);
            return m
                ? { title: `${m.type_name}遊戲`, pic: m.type_pic }
                : { title: '', pic: '' };
        };

        const groupedByType = {};
        for (const cur of data) {
            const menuData = getSideMenuData(cur.type);
            if (!menuData.title && !menuData.pic) continue;

            if (!groupedByType[cur.type]) {
                groupedByType[cur.type] = {
                    type: cur.type,
                    list: [],
                    ...menuData
                };
            }
            groupedByType[cur.type].list.push(cur);
        }

        providerMenuList.value = Object.values(groupedByType);
    } catch (err) {
        console.error(err);
    }
};

const goBack = async () => {
    activeGameType.value.type_name = '';
    activeGameType.value.type = constant.GameType.All;

    await getGameList();
    const index = providerMenuList.value.findIndex(
        (menu) => menu.type === activeProvider.value.type
    );
    if (index !== -1) {
        nextTick(() => {
            const el = providerMenuRefs.value[index]?.menuRef;
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 200);
            }
        });
    }

    Object.keys(activeProvider.value).forEach((key) => {
        activeProvider.value[key] = null;
    });
};

const getAllGame = async (m) => {
    activeProvider.value.type = m.type;
    await getGameList(m.type);
};

watch(
    () => isSearch.value,
    () => {
        noSearchResult.value = true;
        gameName.value = '';
        filterGameList.value = gameList.value;
    }
);

watch(
    () => activeGameType.value,
    async (newGame) => {
        const type = newGame.type;
        if (
            type === constant.GameType.Hot ||
            type === constant.GameType.Experience
        ) {
            scrollToTop();
        } else {
            const index = providerMenuList.value.findIndex(
                (menu) => menu.type === type
            );
            if (index !== -1) {
                nextTick(() => {
                    const el = providerMenuRefs.value[index]?.menuRef;
                    if (el) {
                        setTimeout(() => {
                            el.scrollIntoView({
                                behavior: 'auto',
                                block: 'start'
                            });
                        }, 100);
                    }
                });
            }
        }

        if (newGame.menuLevel > 1) {
            await getGameList(newGame.type, newGame.type_name);
        }
    }
);

watch(
    () => activeProvider.value,
    async (newProvider) => {
        await getGameList(newProvider.type, newProvider.provider_name);
        scrollToTop();
    }
);

watch(
    () => activeTopTab.value,
    (newTab) => {
        if (newTab === constant.GameListTopTab.Recent) {
            activeGameType.value.type = constant.GameType.Hot;
            const list = useLocalStorage.read('recentGame');

            recentGameList.value = gameList.value.filter((g) =>
                list.includes(g.id)
            );
        }
    }
);

onMounted(() => {
    isLoading.value = true;
    nextTick(async () => {
        await getChargeStatus();
        await getSidebarMenu();
        await getGameProvider();

        await getGameList();

        if (officialProfile.value.isNewRegister) {
            open(NewbieGiftPopup);
        }
    });
});
</script>
<template>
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
