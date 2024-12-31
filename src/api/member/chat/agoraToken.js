import apiService from '@/api/apiService';

export const agoraToken = async (token) => {
    const url = '/member/member/agoraToken';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.request('get', url, {}, headers);
};
