import apiService from '@/api/apiService';

export const jackpotGameList = async (token) => {
    const url = '/game/gamelist/jackpot';

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
