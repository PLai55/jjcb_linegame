import apiService from '@/api/apiService';

// 最受歡迎
export const popularGameList = async (token) => {
    const url = '/game/gamelist/popular';

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
