import apiService from '@/api/apiService';

export const addToMyFavorites = async (gameListID, token) => {
    const url = '/game/gamelist/like';
    const data = {
        gameListID: gameListID
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
