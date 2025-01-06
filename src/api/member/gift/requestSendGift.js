import apiService from '@/api/apiService';

export const requestSendGift = async (name, money, token) => {
    const url = '/money/bonus/out';
    const data = {
        name: name,
        money: money
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
