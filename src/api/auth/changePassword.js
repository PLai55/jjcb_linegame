import apiService from '@/api/apiService';

export const changePassword = async (token, newPassword, secret) => {
    const url = '/member/member/password';
    const headers = {
        Authorization: `Bearer ${token}`
    };
    const data = {
        password: newPassword,
        secret: secret
    };

    return apiService.PUT(url, data, headers);
};
