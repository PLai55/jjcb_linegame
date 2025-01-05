import apiService from '@/api/apiService';

export const sendVerifyCode = async (token) => {
    const url = '/money/bonus/phone';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, {}, headers);
};
