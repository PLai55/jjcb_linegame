import apiService from '@/api/apiService';

export const closeGiftPassword = async (password, token) => {
    const url = '/money/bonus/password/close';
    const data = {
        password: password
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.PUT(url, data, headers);
};
