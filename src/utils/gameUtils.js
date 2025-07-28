import constant from './constant';
import { isSoundsOpen, menuBtnSound, normalBtnSound } from './soundsManager';

// 遊戲相關常數
export const GAME_CONSTANTS = {
    CACHE_DURATION: 5 * 60 * 1000, // 5分鐘快取
    API_PAGE_SIZE: 100,
    SCROLL_DELAYS: 100
};

// 檢查是否為熱門或體驗類型
export const isHotOrExperienceType = (type) => {
    return [constant.GameType.Hot, constant.GameType.Experience].includes(type);
};

// 遊戲排序邏輯
export const sortGameList = (data, vipLevel) => {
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

// 音效播放工具
export const playSound = (soundType = 'normal') => {
    if (!isSoundsOpen.value) return;

    const sound = soundType === 'menu' ? menuBtnSound : normalBtnSound;
    sound.currentTime = 0;
    sound.play();
};

// 遊戲快取工具
export class GameCache {
    constructor() {
        this.cache = new Map();
    }

    set(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    get(key) {
        const cached = this.cache.get(key);
        if (!cached) return null;

        if (Date.now() - cached.timestamp > GAME_CONSTANTS.CACHE_DURATION) {
            this.cache.delete(key);
            return null;
        }

        return cached.data;
    }

    has(key) {
        return this.get(key) !== null;
    }

    clear() {
        this.cache.clear();
    }
}

export const buildProviderMenu = (providerMenu) => {
    if (!providerMenu) return [];

    const cacheKey = `${providerMenu.type}_${providerMenu.list?.length || 0}`;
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
        ...(providerMenu.list || []).map((menu) => ({
            sort: menu.sort,
            state: menu.state,
            type: menu.type,
            type_name: menu.provider_name,
            type_pic: menu.logo_pic,
            menuLevel: 2,
            isAll: false
        }))
    ];

    // 快取結果
    providerMenu._cachedMenu = menu;
    providerMenu._cacheKey = cacheKey;
    return menu;
};

// 過濾遊戲列表的工具函數
export const filterGamesByProvider = (gameList, activeGameType) => {
    return activeGameType.isAll
        ? gameList.filter(
              (g) =>
                  g.type !== constant.GameType.Experience &&
                  g.type === activeGameType.type
          )
        : gameList.filter(
              (g) =>
                  g.type !== constant.GameType.Experience &&
                  g.provider_name === activeGameType.type_name &&
                  g.type === activeGameType.type
          );
};

// 搜尋遊戲的工具函數
export const searchGames = (gameList, keyword) => {
    if (!keyword) return [];

    const lowerKeyword = keyword.toLowerCase();
    return gameList.filter((game) => {
        // 快取 toLowerCase 結果避免重複計算
        if (!game._lowerName) {
            game._lowerName = game.name.toLowerCase();
        }
        return game._lowerName.includes(lowerKeyword);
    });
};

// 導航處理器工廠函數
export const createNavigationHandler = (type, dependencies) => {
    return (options = {}) => {
        const {
            playCustomSound = true,
            soundType = 'normal',
            customCallback = null
        } = options;

        // 統一音效處理
        if (playCustomSound) {
            playSound(soundType);
        }

        // 執行自定義回調
        if (customCallback) {
            customCallback();
        }

        // 根據類型執行對應邏輯
        switch (type) {
            case 'back':
                return handleBackNavigation(dependencies, options);
            case 'index':
                return handleIndexNavigation(dependencies, options);
            case 'search':
                return handleSearchNavigation(dependencies, options);
            default:
                console.warn(`Unknown navigation type: ${type}`);
        }
    };
};

// 返回導航處理邏輯
const handleBackNavigation = async (deps, options = {}) => {
    const {
        searchState,
        uiState,
        gameState,
        isInProviderMenu,
        activeProvider,
        activeGameType,
        clearActiveProvider,
        scrollToTop,
        scrollToProviderMenu,
        updateRecentGameList
    } = deps;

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
        uiState.activeTopTab = 'hot';

        // 延遲執行滾動
        if (isHotOrExperience) {
            setTimeout(scrollToTop, GAME_CONSTANTS.SCROLL_DELAYS);
        } else if (currentProviderType) {
            setTimeout(async () => {
                await scrollToProviderMenu(currentProviderType);
            }, GAME_CONSTANTS.SCROLL_DELAYS);
        }
        return;
    }

    // 已在主大廳：滾動到頂部
    scrollToTop();
    if (uiState.activeTopTab === 'recent') {
        updateRecentGameList();
    }
};

// 首頁導航處理邏輯
const handleIndexNavigation = (deps, options = {}) => {
    const {
        searchState,
        uiState,
        gameState,
        activeGameType,
        clearActiveProvider,
        scrollToTop
    } = deps;

    if (searchState.isActive) {
        searchState.isActive = false;
    }

    activeGameType.value = gameState.sideMenuList[0];
    uiState.activeTopTab = 'hot';
    clearActiveProvider();
    scrollToTop();
};

// 搜尋導航處理邏輯
const handleSearchNavigation = (deps, options = {}) => {
    const { searchState, scrollToTop } = deps;

    searchState.hasResults = true;
    searchState.keyword = '';
    searchState.filteredList = deps.gameState.currentList;
    scrollToTop();
};
