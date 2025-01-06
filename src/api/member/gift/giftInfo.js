import apiService from '@/api/apiService';

export const giftInfo = async (token) => {
    const url = `/money/bonus/info`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
