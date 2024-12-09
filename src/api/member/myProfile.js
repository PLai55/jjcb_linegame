import apiService from '@/api/apiService';

export const myProfile = async (token) => {
    const url = '/member/member/me';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
