import apiService from '@/api/apiService';

export const myFavoriteGames = async (token) => {
    const url = '/game/gamelist/getFavoriteGameAll';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
