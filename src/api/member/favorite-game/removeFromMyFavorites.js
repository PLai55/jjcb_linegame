import apiService from '@/api/apiService';

export const removeFromMyFavorites = async (gameListID, token) => {
    const url = `/game/gamelist/unlike?gameListID=${gameListID}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.DELETE(url, {}, headers);
};
