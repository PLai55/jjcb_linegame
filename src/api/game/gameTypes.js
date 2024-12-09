import apiService from '@/api/apiService';

export const gameTypes = async () => {
    const url = '/game/gamelist/type';

    return apiService.GET(url);
};
