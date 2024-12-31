import apiService from '@/api/apiService';

export const verifyPhone = async (code, secret, token) => {
    const url = '/member/member/phone';
    const data = {
        code: code,
        secret: secret
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.PUT(url, data, headers);
};
