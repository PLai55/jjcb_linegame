import * as gameApi from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useLocalStorage } from '@/composables/useLocalStorage';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { debounce } from '@/utils/common';
import constant from '@/utils/constant';
import {
    GAME_CONSTANTS,
    GameCache,
    buildProviderMenu,
    filterGamesByProvider,
    isHotOrExperienceType,
    searchGames,
    sortGameList
} from '@/utils/gameUtils';
import {
    isSoundsOpen,
    menuBtnSound,
    normalBtnSound
} from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import {
    computed,
    nextTick,
    reactive,
    ref,
    shallowReactive,
    shallowRef,
    watch
} from 'vue';

export function useGameManagement(gameContentRef, providerMenuRefs) {
    const { officialProfile } = storeToRefs(useUserInfoStore());
    const { showReminder } = useReminderPopup();

    // 搜尋狀態
    const searchState = shallowReactive({
        isActive: false,
        keyword: '',
        isSearched: false,
        hasResults: true,
        filteredList: shallowRef([]) // 大數據用 shallowRef
    });

    // UI 狀態
    const uiState = reactive({
        isLoading: false,
        activeTopTab: constant.GameListTopTab.Hot
    });

    // 遊戲狀態
    const gameState = shallowReactive({
        originList: shallowRef([]),
        currentList: shallowRef([]),
        recentList: shallowRef([]),
        sideMenuList: shallowRef([]),
        providerMenuList: shallowRef([])
    });

    // 當前選中的分類、供應商和頂部頁籤
    const activeGameType = ref({
        menuLevel: 1,
        type: constant.GameType.Hot,
        type_name: ''
    });
    const activeProvider = ref({ provider_name: null, type: null });

    const clearActiveProvider = () => {
        activeProvider.value.provider_name = null;
        activeProvider.value.type = null;
    };

    const setActiveProvider = (providerName, type) => {
        activeProvider.value.provider_name = providerName;
        activeProvider.value.type = type;
    };

    const hasActiveProvider = () => {
        return (
            activeProvider.value.provider_name !== null &&
            activeProvider.value.type !== null
        );
    };

    const myVIPLevel = computed(() => officialProfile.value.vip);

    // 統一的滾動工具函數
    const scrollToTarget = (options = {}) => {
        const {
            targets = [],
            element = null,
            position = 'top',
            behavior = 'smooth',
            offset = 0,
            delay = 0
        } = options;

        const doScroll = () => {
            if (targets.length > 0) {
                targets.forEach((target) => {
                    const el =
                        typeof target === 'string'
                            ? document.querySelector(target)
                            : target;
                    if (el) {
                        el.scrollTo({ top: 0, behavior });
                    }
                });
                return;
            }

            if (element) {
                const el =
                    typeof element === 'string'
                        ? document.querySelector(element)
                        : element;
                if (el) {
                    if (position === 'top') {
                        el.scrollTo({ top: offset, behavior });
                    } else if (position === 'center') {
                        const container = el.parentElement;
                        if (container) {
                            const containerHeight = container.clientHeight;
                            const elementHeight = el.offsetHeight;
                            const scrollTop =
                                el.offsetTop -
                                containerHeight / 2 +
                                elementHeight / 2 +
                                offset;
                            container.scrollTo({
                                top: Math.max(0, scrollTop),
                                behavior
                            });
                        }
                    } else if (position === 'view') {
                        el.scrollIntoView({ behavior, block: 'start' });
                    }
                }
            }
        };

        if (delay > 0) {
            setTimeout(doScroll, delay);
        } else {
            requestAnimationFrame(doScroll);
        }
    };

    // 處理遊戲類型變更
    const handleGameTypeChange = async (newGame) => {
        const isHotOrExperience = isHotOrExperienceType(newGame.type);

        if (!isInProviderMenu.value) {
            if (isHotOrExperience) {
                uiState.activeTopTab = newGame.type;
                const type =
                    newGame.type === constant.GameType.Hot
                        ? constant.GameType.All
                        : newGame.type;
                await getGameList(type);
                scrollToTop();
            } else {
                gameState.currentList.value = gameState.originList.value;
                uiState.activeTopTab = constant.GameListTopTab.Hot;
                setTimeout(() => {
                    scrollToProviderMenu(newGame.type);
                }, GAME_CONSTANTS.SCROLL_DELAYS);
            }
        } else if (isInProviderMenu.value && !newGame.isAll) {
            uiState.activeTopTab = constant.GameListTopTab.All;
        }
    };
    // 滾動到指定的廠商選單
    const scrollToProviderMenu = async (gameType) => {
        const index = gameState.providerMenuList.value.findIndex(
            (menu) => menu.type === gameType
        );
        if (index === -1 || !gameContentRef.value) return;

        await nextTick();

        const providerMenuRef = providerMenuRefs.value?.[index];
        const targetElement = providerMenuRef?.menuRef;

        if (targetElement) {
            scrollToTarget({
                element: targetElement,
                position: 'view'
            });
        }
    };

    // 更新最近遊戲列表
    const updateRecentGameList = () => {
        const { data: recentGameIds } = useLocalStorage('recentGame', []);
        const ids = Array.isArray(recentGameIds.value)
            ? recentGameIds.value
            : [];

        // 建立遊戲查找 Map
        const gameMap = new Map();
        gameState.originList.value.forEach((game) => {
            gameMap.set(game.id, game);
        });

        let filteredGames;

        if (isInProviderMenu.value) {
            filteredGames = ids
                .map((id) => gameMap.get(id))
                .filter((game) => {
                    if (!game) return false;
                    if (game.type !== activeGameType.value.type) return false;

                    return (
                        activeGameType.value.isAll ||
                        game.provider_name === activeGameType.value.type_name
                    );
                });
        } else {
            // 如果在主大廳，顯示所有類別的最近遊戲（不分類遊戲）
            filteredGames = ids.map((id) => gameMap.get(id)).filter(Boolean);
        }

        gameState.recentList.value = filteredGames.reverse();
    };

    const handleTopTabChange = (newTab) => {
        const isCollectOrRecent = [
            constant.GameListTopTab.Recent,
            constant.GameListTopTab.Collect
        ];

        if (isInProviderMenu.value && isCollectOrRecent.includes(newTab)) {
            activeGameType.value = currentSideMenu.value[0];
        }

        // 當切換到熱門標籤時，確保當前選中的廠商按鈕在可視範圍內
        if (
            (newTab === constant.GameListTopTab.All ||
                newTab === constant.GameListTopTab.Hot) &&
            isInProviderMenu.value
        ) {
            // 使用 setTimeout 確保 DOM 更新後再執行滾動
            setTimeout(() => {
                scrollToSelectedSidebarItem(activeGameType.value);
            }, 100);
        }

        if (newTab === constant.GameListTopTab.Recent) {
            updateRecentGameList();
        }
    };

    const handleProviderModeChange = (isInProviderMode) => {
        uiState.activeTopTab = isInProviderMode
            ? constant.GameListTopTab.All
            : constant.GameListTopTab.Hot;

        // 當切換模式時，如果當前在最近遊戲頁籤，重新更新最近遊戲列表
        if (uiState.activeTopTab === constant.GameListTopTab.Recent) {
            updateRecentGameList();
        }
        scrollToTop();
    };

    // 是否處於單一遊戲供應商的檢視模式
    const isInProviderMenu = computed(() => hasActiveProvider());

    const isInIndex = computed(() => {
        return !searchState.isActive && !isInProviderMenu.value;
    });

    // 側邊欄
    const currentSideMenu = computed(() => {
        if (!isInProviderMenu.value) return gameState.sideMenuList.value;

        const providerMenu = gameState.providerMenuList.value.find(
            (item) => item.type === activeProvider.value.type
        );

        if (!providerMenu) return gameState.sideMenuList.value;

        return buildProviderMenu(providerMenu);
    });

    // 根據當前分類顯示遊戲列表
    const currentGameList = computed(() => {
        if (isInProviderMenu.value) {
            return filterGamesByProvider(
                gameState.currentList.value,
                activeGameType.value
            );
        }
        return gameState.currentList.value;
    });

    // 熱門遊戲列表
    const hotGameList = computed(() => {
        // 若目前Tab為體驗時，搜尋列表為originList去篩選出熱門類別
        // 其他則是由currentList篩選出熱門類別
        const list =
            activeGameType.value.type === 2
                ? gameState.originList.value
                      .filter((g) => g.hot !== 0)
                      .sort((a, b) => b.hot - a.hot)
                : gameState.currentList.value
                      .filter((g) => g.hot !== 0)
                      .sort((a, b) => b.hot - a.hot);

        if (isInProviderMenu.value && !searchState.isActive) {
            return filterGamesByProvider(list, activeGameType.value);
        }
        return list;
    });

    const scrollToTop = () => {
        const targets = ['.sidebar-menu'];
        if (gameContentRef.value) {
            targets.push(gameContentRef.value);
        }
        scrollToTarget({ targets });
    };

    const handleSearch = (value) => {
        // 如果傳入的是布林值，設置搜尋狀態
        if (typeof value === 'boolean') {
            searchState.isSearched = value;
        }

        if (!searchState.keyword) {
            searchState.filteredList.value = hotGameList.value;
        } else {
            searchState.filteredList.value = searchGames(
                gameState.originList.value,
                searchState.keyword
            );
        }

        searchState.hasResults = searchState.filteredList.value.length > 0;

        if (!searchState.hasResults) {
            searchState.filteredList.value = hotGameList.value;
        }
    };

    // 初始化快取
    const gameListCache = new GameCache();

    // 獲取遊戲列表 API
    const getGameList = async (
        type = constant.GameType.All,
        provider = '',
        showLoadingIndicator = true
    ) => {
        const cacheKey = `${type}_${provider}`;

        // 檢查快取
        if (gameListCache.has(cacheKey)) {
            const cached = gameListCache.get(cacheKey);
            gameState.currentList.value = cached;
            if (type === constant.GameType.All && provider === '') {
                gameState.originList.value = cached;
            }
            return;
        }

        if (showLoadingIndicator) {
            showLoading();
        }
        try {
            const params = {
                type,
                provider: provider.toLowerCase(),
                page: 1,
                size: 100
            };
            const result = await gameApi.getGameList(params);
            const { data } = result.data;

            const sortList = sortGameList(data, myVIPLevel.value);

            // 快取結果
            gameListCache.set(cacheKey, sortList);

            gameState.currentList.value = sortList;

            if (type === constant.GameType.All && provider === '') {
                gameState.originList.value = sortList;
            }
        } catch (err) {
            console.error(err);
        } finally {
            if (showLoadingIndicator) {
                hideLoading();
            }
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
                            isAll: true,
                            menuLevel: 1
                        };
                    })
                    .sort((a, b) => a.sort - b.sort);
                gameState.sideMenuList.value = list;
            }
        } catch (err) {
            console.error(err);
        }
    };

    // 獲取遊戲供應商列表 API
    const getGameProvider = async (sideMenuData = null) => {
        try {
            const resp = await gameApi.listProvider();
            if (resp.data.code !== constant.ResponseCode.Success) return;

            // 如果沒有傳入 sideMenuData，使用當前的 sideMenuList
            const menuData = sideMenuData || gameState.sideMenuList.value;

            const getSideMenuData = (type) => {
                const m = menuData.find((g) => g.type === type);
                return m
                    ? { title: m.type_name, pic: m.type_pic }
                    : { title: '', pic: '' };
            };

            const groupedByType = resp.data.data.reduce((acc, cur) => {
                const menuInfo = getSideMenuData(cur.type);
                if (!menuInfo.title && !menuInfo.pic) return acc;

                if (!acc[cur.type]) {
                    acc[cur.type] = { type: cur.type, list: [], ...menuInfo };
                }
                acc[cur.type].list.push(cur);
                return acc;
            }, {});

            Object.values(groupedByType).forEach((group) => {
                group.list.sort((a, b) => a.sort - b.sort);
            });

            const sortOrderMap = menuData.reduce((acc, item, index) => {
                acc[item.type] = index;
                return acc;
            }, {});

            const sortedProviderList = Object.values(groupedByType).sort(
                (a, b) => {
                    const orderA = sortOrderMap[a.type] ?? Infinity;
                    const orderB = sortOrderMap[b.type] ?? Infinity;
                    return orderA - orderB;
                }
            );

            gameState.providerMenuList.value = sortedProviderList;
        } catch (err) {
            console.error(err);
        }
    };

    // 統一導航處理函數
    const navigate = async (type, options = {}) => {
        // 統一音效處理
        if (isSoundsOpen.value) {
            normalBtnSound.currentTime = 0;
            normalBtnSound.play();
        }

        const strategies = {
            back: async () => {
                // 從搜尋模式返回
                if (searchState.isActive) {
                    searchState.isActive = false;
                    scrollToTop();
                    return;
                }

                // 從廠商選單模式返回主大廳
                if (isInProviderMenu.value) {
                    const currentProviderType = activeProvider.value.type;
                    clearActiveProvider();

                    const isHotOrExperience = isHotOrExperienceType(
                        activeGameType.value.type
                    );
                    const prevGameType = isHotOrExperience
                        ? constant.GameType.Hot
                        : currentProviderType || activeGameType.value.type;

                    activeGameType.value = {
                        type_name: '',
                        type: prevGameType,
                        menuLevel: 1
                    };
                    uiState.activeTopTab = constant.GameListTopTab.Hot;

                    await nextTick();
                    if (isHotOrExperience) {
                        scrollToTop();
                    } else if (currentProviderType) {
                        scrollToProviderMenu(currentProviderType);
                        // 返回lobby並scroll到目標遊戲banner時，更新目前activeGameType為熱門分類(收藏)
                        activeGameType.value = 1;
                    }
                    return;
                }

                // 已在主大廳：滾動到頂部
                scrollToTop();
                if (uiState.activeTopTab === constant.GameListTopTab.Recent) {
                    updateRecentGameList();
                }
            },

            index: () => {
                // 關閉搜尋
                if (searchState.isActive) {
                    searchState.isActive = false;
                }

                // 重置到首頁狀態
                if (gameState.sideMenuList.value.length > 0) {
                    activeGameType.value = gameState.sideMenuList.value[0];
                }
                uiState.activeTopTab = constant.GameListTopTab.Hot;
                clearActiveProvider();
                scrollToTop();
            }
        };

        const strategy = strategies[type];
        if (strategy) {
            await strategy();
        } else {
            console.warn(`Unknown navigation type: ${type}`);
        }
        activeGameType.type = 1;
    };

    // 該類型的所有遊戲 - 從 BannerGameList 進入廠商模式
    const getAllGame = async (m) => {
        // 設置 activeProvider，這會觸發進入廠商模式
        setActiveProvider(m.title, m.type);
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

        recentGameList.value.push(game.id);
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

    const isActive = (game) => {
        // 廠商模式下的選中邏輯
        if (game.menuLevel && game.menuLevel > 1) {
            return activeGameType.value.type_name === game.type_name;
        }

        return false;
    };

    const handleSidebarClick = (g) => {
        if (isSoundsOpen.value) {
            menuBtnSound.currentTime = 0;
            menuBtnSound.play();
        }
        activeGameType.value = { ...g };
        if (isInProviderMenu.value && g.isAll) {
            uiState.activeTopTab = 0;
        }

        // 如果在廠商模式下點擊特定廠商類別（不是廠商總覽），需要滾動到對應位置
        if (isInProviderMenu.value && g.menuLevel === 2 && !g.isAll) {
            nextTick(() => {
                scrollToSelectedSidebarItem(g, true);
            });
        }
    };

    // 滾動到選中的 sidebar 項目
    const scrollToSelectedSidebarItem = async (selectedGame) => {
        await nextTick();

        const targetIndex = currentSideMenu.value.findIndex(
            (menu) =>
                menu.type_name === selectedGame.type_name &&
                menu.type === selectedGame.type
        );

        if (targetIndex === -1) return;

        const sidebarContainer = document.querySelector('.sidebar-menu');
        if (!sidebarContainer) return;

        const sidebarItems = sidebarContainer.querySelectorAll('.sidebar-item');
        const targetItem = sidebarItems[targetIndex];
        if (!targetItem) {
            // 檢查元素是否在可視範圍內
            const containerRect = sidebarContainer.getBoundingClientRect();
            const itemRect = targetItem.getBoundingClientRect();
            const isVisible =
                itemRect.top >= containerRect.top &&
                itemRect.bottom <= containerRect.bottom;

            if (!isVisible) {
                scrollToTarget({
                    element: targetItem,
                    position: 'center'
                });
            }
        } else {
            // 如果找不到目標項目，根據索引位置決定滾動方向
            const totalItems = currentSideMenu.value.length;
            const halfPoint = Math.floor(totalItems / 2);

            if (targetIndex > halfPoint) {
                scrollToTarget({
                    element: sidebarContainer,
                    position: 'top',
                    offset:
                        sidebarContainer.scrollHeight -
                        sidebarContainer.clientHeight,
                    delay: 100
                });
            } else {
                scrollToTarget({
                    element: sidebarContainer,
                    position: 'top'
                });
            }
        }
    };

    // 初始化
    const initialize = async () => {
        uiState.isLoading = true;

        try {
            await Promise.all([
                getChargeStatus(),
                getSidebarMenu(),
                getGameList(constant.GameType.All, '', false)
            ]);

            if (gameState.sideMenuList.value.length > 0) {
                await getGameProvider(gameState.sideMenuList.value);
            }

            // 初始化完成後更新最近遊戲列表
            updateRecentGameList();
        } catch (error) {
            console.error('Initialize failed:', error);
        } finally {
            uiState.isLoading = false;
        }

        return officialProfile.value.isNewRegister;
    };

    // 防抖的滾動函數
    const debouncedScrollToSidebar = debounce(scrollToSelectedSidebarItem, 150);

    // 統一的狀態變更處理
    watch(
        () => searchState.isActive,
        () => {
            searchState.hasResults = true;
            searchState.keyword = '';
            searchState.filteredList.value = gameState.currentList.value;
            scrollToTop();
        }
    );

    // 合併遊戲類型和供應商變更的監聽
    watch(
        [
            () => activeGameType.value,
            () => activeProvider.value.type,
            () => activeProvider.value.provider_name
        ],
        async (
            [newGameType, newProviderType, newProviderName],
            [oldGameType, oldProviderType, oldProviderName]
        ) => {
            // 檢查遊戲類型是否變更
            if (newGameType !== oldGameType) {
                await handleGameTypeChange(newGameType);
            }

            // 檢查供應商是否變更
            if (
                newProviderType !== oldProviderType ||
                newProviderName !== oldProviderName
            ) {
                if (newProviderType && newProviderName) {
                    await nextTick();
                    if (currentSideMenu.value.length > 0) {
                        const matchingProvider = currentSideMenu.value.find(
                            (menu) => menu.type_name === newProviderName
                        );
                        const targetProvider =
                            matchingProvider || currentSideMenu.value[0];
                        activeGameType.value = targetProvider;
                        await nextTick();
                        debouncedScrollToSidebar(targetProvider);
                    }
                }
            }
        },
        { flush: 'post', deep: true }
    );

    // UI 狀態變更監聽
    watch(
        [() => uiState.activeTopTab, () => isInProviderMenu.value],
        (
            [newTopTab, newIsInProviderMenu],
            [oldTopTab, oldIsInProviderMenu]
        ) => {
            if (newTopTab !== oldTopTab) {
                handleTopTabChange(newTopTab);
            }
            if (newIsInProviderMenu !== oldIsInProviderMenu) {
                handleProviderModeChange(newIsInProviderMenu);
            }
        },
        { flush: 'post' }
    );

    return {
        // 狀態分組
        searchState,
        uiState,
        gameState,

        // 向後相容 (保留必要的 computed 供組件使用)
        isSearched: computed({
            get: () => searchState.isSearched,
            set: (value) => {
                searchState.isSearched = value;
            }
        }),
        isSearch: computed({
            get: () => searchState.isActive,
            set: (value) => {
                searchState.isActive = value;
            }
        }),
        gameName: computed({
            get: () => searchState.keyword,
            set: (value) => {
                searchState.keyword = value;
            }
        }),
        isLoading: computed(() => uiState.isLoading),
        noSearchResult: computed(() => !searchState.hasResults),
        gameList: computed(() => gameState.currentList.value),
        originGameList: computed(() => gameState.originList.value),
        recentGameList: computed(() => gameState.recentList.value),
        filterGameList: computed(() => searchState.filteredList.value),
        sideMenuList: computed(() => gameState.sideMenuList.value),
        providerMenuList: computed(() => gameState.providerMenuList.value),
        activeTopTab: computed({
            get: () => uiState.activeTopTab,
            set: (value) => {
                uiState.activeTopTab = value;
            }
        }),

        // 核心功能
        activeGameType,
        activeProvider,
        isInProviderMenu,
        currentSideMenu,
        currentGameList,
        hotGameList,
        isInIndex,

        // 方法
        initialize,
        handleSidebarClick,
        handleSearch,
        scrollToTop,
        scrollToTarget,
        navigate,
        getAllGame,
        isActive,
        goToGame
    };
}
