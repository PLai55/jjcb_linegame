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
import { computed, nextTick, ref, shallowRef, watch } from 'vue';

export function useGameManagement(scrollParent, providerMenuRefs) {
    const { officialProfile } = storeToRefs(useUserInfoStore());

    const isLoading = ref(false);
    const isSearch = ref(false);
    const gameName = ref(''); // 搜尋關鍵字
    const noSearchResult = ref(true); // 搜尋結果是否為空
    const isSearched = ref(false);

    const originGameList = shallowRef([]); // 原始遊戲列表
    const gameList = shallowRef([]);

    const recentGameList = shallowRef([]); // 最近遊戲列表

    const filterGameList = shallowRef([]); // 搜尋篩選後的遊戲列表
    const sideMenuList = shallowRef([]); // 側邊選單
    const providerMenuList = shallowRef([]); // 遊戲供應商選單

    // 當前選中的分類、供應商和頂部頁籤
    const activeGameType = ref({
        menuLevel: 1,
        type: constant.GameType.Hot,
        type_name: ''
    });
    const activeProvider = ref({ provider_name: null, type: null });
    const activeTopTab = ref(constant.GameListTopTab.Hot);

    const myVIPLevel = computed(() => officialProfile.value.vip);

    // 遊戲排序邏輯
    const sortGameList = (data, vipLevel) => {
        if (!data || !Array.isArray(data)) return [];
        return data.sort((a, b) => {
            if (vipLevel < 2) {
                if (a.is_free !== b.is_free) return b.is_free - a.is_free;
                if (a.vip !== b.vip) return a.vip - b.vip;
            }
            if (a.sort !== b.sort) return b.sort - a.sort;
            return a.id.localeCompare(b.id);
        });
    };

    // 處理遊戲類型變更
    const handleGameTypeChange = async (newGame) => {
        const isHotOrExperience = [
            constant.GameType.Hot,
            constant.GameType.Experience
        ].includes(newGame.type);

        if (newGame.menuLevel === 1) {
            if (isHotOrExperience) {
                activeTopTab.value = newGame.type;
                const type =
                    newGame.type === constant.GameType.Hot
                        ? constant.GameType.All
                        : newGame.type;
                await getGameList(type);
                scrollToTop();
            } else {
                activeTopTab.value = constant.GameListTopTab.Hot;
                await scrollToProviderMenu(newGame.type);
            }
        } else if (newGame.menuLevel === 2) {
            scrollToTop();
            const provider = newGame.isAll ? '' : newGame.type_name;
            activeTopTab.value = constant.GameListTopTab.All;
            await getGameList(newGame.type, provider);
        }
    };

    // 滾動到指定的廠商選單
    const scrollToProviderMenu = async (gameType) => {
        const index = providerMenuList.value.findIndex(
            (menu) => menu.type === gameType
        );
        if (index !== -1) {
            await nextTick();
            const el = providerMenuRefs.value[index]?.menuRef;
            if (el) {
                requestAnimationFrame(() => {
                    el.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                });
            }
        }
    };

    // 更新最近遊戲列表
    const updateRecentGameList = () => {
        const { data: recentGameIds } = useLocalStorage('recentGame', []);
        const ids = Array.isArray(recentGameIds.value)
            ? recentGameIds.value
            : [];

        // 建立遊戲查找 Map 提升效能
        const gameMap = new Map();
        originGameList.value.forEach((game) => {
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

        recentGameList.value = filteredGames;
    };

    const handleTopTabChange = (newTab) => {
        // 切換頁籤時重置滾動位置
        scrollToTop();
        if (newTab === constant.GameListTopTab.Recent) {
            updateRecentGameList();
        }
    };

    const handleProviderModeChange = (isInProviderMode) => {
        activeTopTab.value = isInProviderMode
            ? constant.GameListTopTab.All
            : constant.GameListTopTab.Hot;

        // 當切換模式時，如果當前在最近遊戲頁籤，重新更新最近遊戲列表
        if (activeTopTab.value === constant.GameListTopTab.Recent) {
            updateRecentGameList();
        }
    };

    // 是否處於單一遊戲供應商的檢視模式
    const isInProviderMenu = computed(() =>
        Object.values(activeProvider.value).some((v) => v !== null)
    );

    const isInIndex = computed(() => {
        return !isSearch.value && !isInProviderMenu.value;
    });

    // 側邊欄
    const currentSideMenu = computed(() => {
        if (!isInProviderMenu.value) return sideMenuList.value;

        const providerMenu = providerMenuList.value.find(
            (item) => item.type === activeProvider.value.type
        );

        if (!providerMenu) return sideMenuList.value;

        // 快取結果避免重複計算
        const cacheKey = `${providerMenu.type}_${providerMenu.list.length}`;
        if (providerMenu._cachedMenu && providerMenu._cacheKey === cacheKey) {
            return providerMenu._cachedMenu;
        }

        const menu = [
            {
                type_name: providerMenu.title,
                type: providerMenu.type,
                type_pic: providerMenu.pic,
                menuLevel: 2,
                isAll: true
            },
            ...providerMenu.list.map((menu) => ({
                sort: menu.sort,
                state: menu.state,
                type: menu.type,
                type_name: menu.provider_name,
                type_pic: menu.logo_pic,
                menuLevel: 2,
                isAll: false
            }))
        ];

        providerMenu._cachedMenu = menu;
        providerMenu._cacheKey = cacheKey;
        return menu;
    });

    // 根據當前分類顯示遊戲列表
    const currentGameList = computed(() => {
        if (isInProviderMenu.value) {
            return activeGameType.value.isAll
                ? gameList.value
                : gameList.value.filter(
                      (g) => g.provider_name === activeGameType.value.type_name
                  );
        }

        return gameList.value;
    });

    // 熱門遊戲列表
    const hotGameList = computed(() => {
        return [...originGameList.value].sort((a, b) => b.hot - a.hot);
    });

    const scrollToTop = () => {
        if (scrollParent.value) {
            // iOS Safari 的強制滾動重置
            scrollParent.value.style.overflow = 'hidden';
            scrollParent.value.scrollTop = 0;

            // 使用 requestAnimationFrame 確保滾動重置完成
            requestAnimationFrame(() => {
                scrollParent.value.style.overflow = '';
                scrollParent.value?.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    };

    const handleSearch = (value) => {
        isSearched.value = value;

        if (!gameName.value) {
            filterGameList.value = hotGameList.value;
        } else {
            const keyword = gameName.value.toLowerCase();
            filterGameList.value = originGameList.value.filter((g) => {
                // 快取 toLowerCase 結果以避免重複計算
                if (!g._lowerName) {
                    g._lowerName = g.name.toLowerCase();
                }
                return g._lowerName.includes(keyword);
            });
        }

        noSearchResult.value = filterGameList.value.length === 0;
    };

    // API 快取機制
    const gameListCache = new Map();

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
            if (Date.now() - cached.timestamp < 5 * 60 * 1000) {
                // 5分鐘快取
                gameList.value = cached.data;
                if (type === constant.GameType.All && provider === '') {
                    originGameList.value = cached.data;
                }
                return;
            }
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
            gameListCache.set(cacheKey, {
                data: sortList,
                timestamp: Date.now()
            });

            gameList.value = sortList;

            if (type === constant.GameType.All && provider === '') {
                originGameList.value = sortList;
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
                sideMenuList.value = list;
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
            const menuData = sideMenuData || sideMenuList.value;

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

        // 如果是從搜尋模式返回，只關閉搜尋，保持原本的狀態
        if (isSearch.value) {
            isSearch.value = false;
            return;
        }

        // 如果在廠商選單模式，清除供應商選擇回到主大廳
        if (isInProviderMenu.value) {
            // 保存當前廠商類型，用於滾動回到對應位置
            const currentProviderType = activeProvider.value.type;
            
            // 清除供應商選擇，回到主大廳
            Object.keys(activeProvider.value).forEach((key) => {
                activeProvider.value[key] = null;
            });

            // 判斷原本的遊戲類型是否為熱門或體驗
            const isHotOrExperience = [
                constant.GameType.Hot,
                constant.GameType.Experience
            ].includes(activeGameType.value.type);

            // 如果是熱門或體驗類型，重設為熱門，否則保持原類型
            const prevGameType = isHotOrExperience
                ? constant.GameType.Hot
                : currentProviderType || activeGameType.value.type;

            activeGameType.value = {
                type_name: '',
                type: prevGameType,
                menuLevel: 1
            };

            // 重設頁籤為熱門
            activeTopTab.value = constant.GameListTopTab.Hot;

            // 如果不是熱門或體驗類型，滾動到對應的廠商位置
            if (!isHotOrExperience && currentProviderType) {
                await scrollToProviderMenu(currentProviderType);
            } else {
                scrollToTop();
            }
            return;
        }

        // 如果已在主大廳且不在搜尋模式，只需滾動到頂部
        if (!isInProviderMenu.value) {
            scrollToTop();
            // 如果當前在最近遊戲頁籤，重新更新最近遊戲列表
            if (activeTopTab.value === constant.GameListTopTab.Recent) {
                updateRecentGameList();
            }
            return;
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

    // 初始化
    const initialize = async () => {
        isLoading.value = true;

        try {
            await Promise.all([
                getChargeStatus(),
                getSidebarMenu(),
                getGameList(constant.GameType.All, '', false)
            ]);

            if (sideMenuList.value.length > 0) {
                await getGameProvider(sideMenuList.value);
            }

            // 初始化完成後更新最近遊戲列表
            updateRecentGameList();
        } catch (error) {
            console.error('Initialize failed:', error);
        } finally {
            isLoading.value = false;
        }

        return officialProfile.value.isNewRegister;
    };

    watch(isSearch, () => {
        noSearchResult.value = true;
        gameName.value = '';
        filterGameList.value = gameList.value;
    });

    watch(
        () => activeGameType.value,
        (newGame) => {
            handleGameTypeChange(newGame);
        },
        { flush: 'post', deep: true } // 在 DOM 更新後執行
    );

    watch(
        [
            () => activeProvider.value.type,
            () => activeProvider.value.provider_name
        ],
        ([newType, newProviderName], [oldType, oldProviderName]) => {
            if (newType === oldType && newProviderName === oldProviderName) {
                return;
            }

            if (newType && newProviderName) {
                const active = currentSideMenu.value.find(
                    (s) => s.type === newType && s.type_name === newProviderName
                );

                if (active) {
                    activeGameType.value = active;
                    scrollToTop();
                }
            }
        },
        { flush: 'post' } // 在 DOM 更新後執行
    );

    watch(() => activeTopTab.value, handleTopTabChange, { flush: 'post' });

    watch(() => isInProviderMenu.value, handleProviderModeChange, {
        flush: 'post'
    });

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
        hotGameList,
        isInIndex,
        initialize,
        handleSearch,
        scrollToTop,
        goBack,
        getAllGame,
        goToGame
    };
}
