import allGamesCoverList from '@mock/images/all-games/allGamesCoverList.js';

// 獲取圖片數據
const gameCoversData = Object.values(allGamesCoverList);

/**
 * 自動生成遊戲數據
 * @param {string[]} covers - 圖片 URL 列表
 * @returns {Object[]} - 遊戲數據列表
 */
const generateAllGameList = (covers) => {
    return covers.map((cover, index) => ({
        id: 100 + index, // 假設 ID 從 1000 開始遞增
        gameGroupID: 27,
        gameTypeID: 1,
        name: `GAME ${index + 1}`,
        displayName: `GAME ${index + 1}`,
        bettingCode: `CODE ${index + 1}`,
        isSpecial: 2,
        isSlot: 2,
        sort: index + 1,
        status: 1,
        trialPlay: 1,
        imagePc: cover,
        imageH5: cover,
        roomUrl: null,
        gameUrl: '',
        recommendedSort: 0,
        isFavorite: false
    }));
};

// 生成遊戲列表數據
const allGameListMock = generateAllGameList(gameCoversData);

export default allGameListMock;
