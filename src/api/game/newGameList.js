import apiService from '@/api/apiService';

// 最新遊戲
export const newGameList = async (token) => {
    const url = '/game/gamelist/new';

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
