import apiService from '@/api/apiService';

export const myVip = async (token) => {
    const url = '/member/vip/info';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.request('get', url, {}, headers);
};
