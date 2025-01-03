import apiService from '@/api/apiService';

export const myMoney = async (token) => {
    const url = '/money/wallet/member/money';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.request('get', url, {}, headers);
};
