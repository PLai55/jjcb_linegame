import apiService from '@/api/apiService';

export const verifyPassword = async (token, oldPassword) => {
    const url = '/member/member/password';
    const headers = {
        Authorization: `Bearer ${token}`
    };
    const data = {
        password: oldPassword
    };

    return apiService.POST(url, data, headers);
};
