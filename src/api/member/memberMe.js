import apiService from '@/api/apiService';

export const memberMe = async (token) => {
    const url = '/member/member/me';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.request('get', url, {}, headers);
};
