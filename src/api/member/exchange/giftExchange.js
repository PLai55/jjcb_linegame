import apiService from '@/api/apiService';

export const giftExchange = async (code, token) => {
    const url = '/member/gift/exchange';
    const data = {
        code: code
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
