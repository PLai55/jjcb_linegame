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

    // 處理遊戲類型變更的統一邏輯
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
            setTimeout(() => {
                el?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 200);
        }
    };

    // 更新最近遊戲列表
    const updateRecentGameList = () => {
        const { data: recentGameIds } = useLocalStorage('recentGame', []);
        const ids = Array.isArray(recentGameIds.value)
            ? recentGameIds.value
            : [];

        // 如果在廠商選單模式，根據 activeGameType 篩選最近遊戲
        if (isInProviderMenu.value) {
            if (activeGameType.value.isAll) {
                // 如果是該類別的全部遊戲，顯示該類別的所有最近遊戲
                recentGameList.value = ids
                    .map((id) => {
                        return originGameList.value.find(
                            (g) =>
                                g.type === activeGameType.value.type &&
                                g.id === id
                        );
                    })
                    .filter(Boolean);
            } else {
                // 如果是特定廠商，根據 type_name 篩選該廠商的最近遊戲
                recentGameList.value = ids
                    .map((id) => {
                        return originGameList.value.find(
                            (g) =>
                                g.type === activeGameType.value.type &&
                                g.provider_name ===
                                    activeGameType.value.type_name &&
                                g.id === id
                        );
                    })
                    .filter(Boolean);
            }
        } else {
            // 如果在主大廳，顯示所有類別的最近遊戲（不分類遊戲）
            recentGameList.value = ids
                .map((id) => {
                    return originGameList.value.find((g) => g.id === id);
                })
                .filter(Boolean);
        }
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

    // 搜尋結果
    const searchResults = computed(() => {
        if (!gameName.value) return hotGameList.value;

        const keyword = gameName.value.toLowerCase();
        return originGameList.value.filter((g) =>
            g.name.toLowerCase().includes(keyword)
        );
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
        return [...currentGameList.value].sort((a, b) => a.hot - b.hot);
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

    // 處理遊戲搜尋 (優化版)
    const handleSearch = (value) => {
        isSearched.value = value;
        filterGameList.value = searchResults.value;
        noSearchResult.value = searchResults.value.length === 0;
    };

    // 獲取遊戲列表 API
    const getGameList = async (
        type = constant.GameType.All,
        provider = '',
        showLoadingIndicator = true
    ) => {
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
            // 清除供應商選擇，回到主大廳
            Object.keys(activeProvider.value).forEach((key) => {
                activeProvider.value[key] = null;
            });
            
            // 重設遊戲類型為熱門
            activeGameType.value = {
                type_name: '',
                type: constant.GameType.Hot,
                menuLevel: 1
            };
            
            // 重設頁籤為熱門
            activeTopTab.value = constant.GameListTopTab.Hot;
            
            // 滾動到頂部
            scrollToTop();
            return;
        }

        if (!isInProviderMenu.value) {
            scrollToTop();
            // 如果當前在最近遊戲頁籤，重新更新最近遊戲列表
            if (activeTopTab.value === constant.GameListTopTab.Recent) {
                updateRecentGameList();
            }
            return;
        }

        const isHotOrExperience = [
            constant.GameType.Hot,
            constant.GameType.Experience
        ].includes(activeGameType.value.type);

        const prevGameType = isHotOrExperience
            ? constant.GameType.Hot
            : activeGameType.value.type;

        activeGameType.value = {
            type_name: '',
            type: prevGameType,
            menuLevel: 1
        };

        Object.keys(activeProvider.value).forEach((key) => {
            activeProvider.value[key] = null;
        });

        if (isHotOrExperience) {
            // 如果是熱門或體驗，重新載入遊戲列表並滾動到頂部
            activeTopTab.value = prevGameType;
            scrollToTop();
            await getGameList(prevGameType);
        } else {
            // 如果是其他分類，重新載入所有遊戲並滾動到對應的廠商選單位置
            activeTopTab.value = constant.GameListTopTab.Hot;
            await getGameList(constant.GameType.All);
            // 滾動到對應的廠商選單位置
            await scrollToProviderMenu(prevGameType);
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
        searchResults,
        isInIndex,
        initialize,
        handleSearch,
        scrollToTop,
        goBack,
        getAllGame,
        goToGame
    };
}
