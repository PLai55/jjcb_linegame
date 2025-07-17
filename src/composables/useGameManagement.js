import * as gameApi from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { showReminder } from '@/components/play-now/popup/popupService';
import { useLocalStorage } from '@/composables/useLocalStorage';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import { computed, nextTick, ref, watch } from 'vue';

export function useGameManagement(scrollParent, providerMenuRefs) {
    const { officialProfile } = storeToRefs(useUserInfoStore());

    const isLoading = ref(false);
    const isSearch = ref(false);
    const gameName = ref(''); // 搜尋關鍵字
    const noSearchResult = ref(true); // 搜尋結果是否為空
    const isSearched = ref(false);

    const originGameList = ref([]); // 原始遊戲列表
    const gameList = ref([]);

    const recentGameList = ref([]); // 最近遊戲列表

    const filterGameList = ref([]); // 搜尋篩選後的遊戲列表
    const sideMenuList = ref([]); // 側邊選單
    const providerMenuList = ref([]); // 遊戲供應商選單

    // 當前選中的分類、供應商和頂部頁籤
    const activeGameType = ref({
        menuLevel: 1,
        type: constant.GameType.Hot,
        type_name: ''
    });
    const activeProvider = ref({ provider_name: null, type: null });
    const activeTopTab = ref(constant.GameListTopTab.Hot);

    const myVIPLevel = computed(() => officialProfile.value.vip);

    // 是否處於單一遊戲供應商的檢視模式
    const isInProviderMenu = computed(() =>
        Object.values(activeProvider.value).some((v) => v !== null)
    );

    const isInIndex = computed(() => {
        return !isSearch.value && !isInProviderMenu.value;
    });

    // 根據當前是否在供應商檢視中，動態決定側邊欄的內容
    const currentSideMenu = computed(() => {
        if (isInProviderMenu.value) {
            const providerMenu = providerMenuList.value.find(
                (item) => item.type === activeProvider.value.type
            );
            if (providerMenu) {
                const m = providerMenu.list.map((menu) => ({
                    sort: menu.sort,
                    state: menu.state,
                    type: menu.type,
                    type_name: menu.provider_name,
                    type_pic: menu.logo_pic,
                    menuLevel: 2,
                    isAll: false
                }));

                m.unshift({
                    type_name: providerMenu.title,
                    type: providerMenu.type,
                    type_pic: providerMenu.pic,
                    menuLevel: 2,
                    isAll: true
                });
                return m;
            }
        }
        return sideMenuList.value;
    });

    // 根據當前選擇的分類，決定要顯示的遊戲列表
    const currentGameList = computed(() => {
        if (activeTopTab.value === constant.GameListTopTab.Hot) {
            return [...gameList.value].sort((a, b) => a.hot - b.hot);
        }

        if (activeTopTab.value === constant.GameListTopTab.Recent) {
            return recentGameList.value;
        }
        return gameList.value;
    });

    const scrollToTop = () => {
        scrollParent.value?.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // 處理遊戲搜尋
    const handleSearch = (value) => {
        isSearched.value = value;
        noSearchResult.value = false;
        if (!gameName.value) {
            filterGameList.value = originGameList.value;
            return;
        }
        const keyword = gameName.value.toLowerCase();
        const filtered = originGameList.value.filter((g) =>
            g.name.toLowerCase().includes(keyword)
        );
        filterGameList.value = filtered;
        noSearchResult.value = !filtered.length;
    };

    // 獲取遊戲列表 API
    const getGameList = async (type = constant.GameType.All, provider = '') => {
        showLoading();
        try {
            const params = {
                type,
                provider: provider.toLowerCase(),
                page: 1,
                size: 100
            };
            const result = await gameApi.getGameList(params);
            const { data } = result.data;

            const sortList =
                data?.sort((a, b) => {
                    if (myVIPLevel.value < 2) {
                        if (a.is_free !== b.is_free)
                            return b.is_free - a.is_free;
                        if (a.vip !== b.vip) return a.vip - b.vip;
                    }
                    if (a.sort !== b.sort) return b.sort - a.sort;
                    return a.id.localeCompare(b.id);
                }) || [];

            gameList.value = sortList;

            if (type === constant.GameType.All && provider === '') {
                originGameList.value = sortList;
            }
        } catch (err) {
            console.error(err);
        } finally {
            hideLoading();
        }
    };

    // 首儲狀態
    const getChargeStatus = async () => {
        try {
            const result = await first();
            if (result.data.code === constant.ResponseCode.Success) {
                officialProfile.value.isFirstCharge = result.data.data.status;
            }
        } catch (err) {
            console.error(err);
        }
    };

    // 側邊欄選單
    const getSidebarMenu = async () => {
        try {
            const resp = await gameApi.listGameType();
            const { code, data } = resp.data;
            if (code === constant.ResponseCode.Success) {
                const list = data
                    .map((d) => {
                        return {
                            ...d,
                            isAll: true
                        };
                    })
                    .sort((a, b) => a.sort - b.sort);
                sideMenuList.value = list;
            }
        } catch (err) {
            console.error(err);
        }
    };

    // 獲取遊戲供應商列表 API
    const getGameProvider = async () => {
        try {
            const resp = await gameApi.listProvider();
            if (resp.data.code !== constant.ResponseCode.Success) return;

            const getSideMenuData = (type) => {
                const m = sideMenuList.value.find((g) => g.type === type);
                return m
                    ? { title: m.type_name, pic: m.type_pic }
                    : { title: '', pic: '' };
            };

            const groupedByType = resp.data.data.reduce((acc, cur) => {
                const menuData = getSideMenuData(cur.type);
                if (!menuData.title && !menuData.pic) return acc;

                if (!acc[cur.type]) {
                    acc[cur.type] = { type: cur.type, list: [], ...menuData };
                }
                acc[cur.type].list.push(cur);
                return acc;
            }, {});

            Object.values(groupedByType).forEach((group) => {
                group.list.sort((a, b) => a.sort - b.sort);
            });

            const sortOrderMap = sideMenuList.value.reduce(
                (acc, item, index) => {
                    acc[item.type] = index;
                    return acc;
                },
                {}
            );

            const sortedProviderList = Object.values(groupedByType).sort(
                (a, b) => {
                    const orderA = sortOrderMap[a.type] ?? Infinity;
                    const orderB = sortOrderMap[b.type] ?? Infinity;
                    return orderA - orderB;
                }
            );

            providerMenuList.value = sortedProviderList;
        } catch (err) {
            console.error(err);
        }
    };

    // 返回主列表
    const goBack = async () => {
        if (isSoundsOpen.value) {
            normalBtnSound.currentTime = 0;
            normalBtnSound.play();
        }

        isSearch.value = false;
        if (!isInProviderMenu.value) {
            scrollToTop();
            return;
        }

        const providerTypeToScrollTo = activeProvider.value.type;
        const index = providerMenuList.value.findIndex(
            (menu) => menu.type === providerTypeToScrollTo
        );

        activeGameType.value.type_name = '';
        activeGameType.value.type = constant.GameType.Hot;
        activeGameType.value.menuLevel = 1;
        Object.keys(activeProvider.value).forEach((key) => {
            activeProvider.value[key] = null;
        });

        if (index !== -1) {
            await nextTick();
            const el = providerMenuRefs.value[index]?.menuRef;
            setTimeout(() => {
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 200);
        }
    };

    // 該類型的所有遊戲
    const getAllGame = async (m) => {
        activeProvider.value.provider_name = m.title;
        activeProvider.value.type = m.type;
    };

    // 進入遊戲
    const goToGame = async (game) => {
        const { data: recentGameList } = useLocalStorage('recentGame', []);
        const index = recentGameList.value.indexOf(game.id);
        if (index !== -1) {
            recentGameList.value.splice(index, 1);
        }
        if (recentGameList.value.length >= constant.MaxRecentCount) {
            recentGameList.value.shift();
        }

        recentGameList.value.unshift(game.id);
        useLocalStorage.write('recentGame', recentGameList.value);

        // 維護中
        if (game.state === constant.GameState.Disabled) {
            await showReminder('遊戲維護中，請稍後再試');
            return;
        }
        // VIP等級不足
        if (game.vip > myVIPLevel.value) {
            await showReminder(
                `此遊戲VIP等級為${game.vip}，您的VIP等級為${myVIPLevel.value}\n請提升VIP等級`
            );
            return;
        }

        router.push({
            name: 'game-iframe',
            query: { id: game.id, screen: game.screen, type: game.type }
        });
    };

    // 初始化函式，並行獲取所有初始資料
    const initialize = async () => {
        isLoading.value = true;
        await Promise.all([
            getChargeStatus(),
            getSidebarMenu().then(getGameProvider)
        ]);
        await getGameList();
        isLoading.value = false;
        return officialProfile.value.isNewRegister;
    };

    watch(isSearch, () => {
        noSearchResult.value = true;
        gameName.value = '';
        filterGameList.value = gameList.value;
    });

    watch(
        () => activeGameType.value,
        async (newGame) => {
            if (
                [constant.GameType.Hot, constant.GameType.Experience].includes(
                    newGame.type
                )
            ) {
                const type =
                    newGame.type === constant.GameType.Hot
                        ? constant.GameType.All
                        : newGame.type;
                await getGameList(type);
                scrollToTop();
            } else {
                const index = providerMenuList.value.findIndex(
                    (menu) => menu.type === newGame.type
                );
                if (index !== -1) {
                    await nextTick();
                    const el = providerMenuRefs.value[index]?.menuRef;
                    setTimeout(() => {
                        el?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 200);
                }
            }

            if (
                ![constant.GameType.Hot, constant.GameType.Experience].includes(
                    newGame.type
                ) &&
                newGame.menuLevel > 1
            ) {
                const provider = newGame.isAll ? '' : newGame.type_name;
                activeTopTab.value = constant.GameListTopTab.All;
                await getGameList(newGame.type, provider);
            }
        },
        { deep: true }
    );

    watch(
        () => activeProvider.value,
        (newProvider) => {
            if (newProvider.type && newProvider.provider_name) {
                const active = currentSideMenu.value.find(
                    (s) =>
                        s.type === newProvider.type &&
                        s.type_name === newProvider.provider_name
                );

                activeGameType.value = active;
                scrollToTop();
            }
        },
        { deep: true }
    );

    watch(
        () => activeTopTab.value,
        (newTab) => {
            if (
                [
                    constant.GameListTopTab.Recent,
                    constant.GameListTopTab.Collect
                ].includes(newTab)
            ) {
                activeGameType.value = currentSideMenu.value[0];
            }

            if (newTab === constant.GameListTopTab.Recent) {
                // activeGameType.value = currentSideMenu.value[0];
                const { data: recentGameIds } = useLocalStorage(
                    'recentGame',
                    []
                );

                const ids = Array.isArray(recentGameIds.value)
                    ? recentGameIds.value
                    : [];
                recentGameList.value = ids
                    .map((id) => {
                        return originGameList.value.find(
                            (g) =>
                                g.type === activeGameType.value.type &&
                                g.id === id
                        );
                    })
                    .filter(Boolean);
            }

            // scrollToTop();
        }
    );

    watch(
        () => isInProviderMenu.value,
        (newValue) => {
            if (newValue) {
                activeTopTab.value = constant.GameListTopTab.All;
            } else {
                activeTopTab.value = constant.GameListTopTab.Hot;
            }
        }
    );

    return {
        isLoading,
        isSearched,
        isSearch,
        gameName,
        noSearchResult,
        gameList,
        originGameList,
        recentGameList,
        filterGameList,
        sideMenuList,
        providerMenuList,
        activeGameType,
        activeProvider,
        activeTopTab,
        isInProviderMenu,
        currentSideMenu,
        currentGameList,
        isInIndex,
        initialize,
        handleSearch,
        scrollToTop,
        goBack,
        getAllGame,
        goToGame
    };
}
