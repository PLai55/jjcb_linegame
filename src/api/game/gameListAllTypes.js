import apiService from '@/api/apiService';

export const gameListAllTypes = async (token) => {
    const url = '/game/gamelist/typeList';

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
