import apiService from '@/api/apiService';

export const requestGameMoneyBack = async (token) => {
    const url = '/game/game/recycle';
    const data = {};
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
