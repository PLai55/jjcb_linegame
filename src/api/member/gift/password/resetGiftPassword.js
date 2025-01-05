import apiService from '@/api/apiService';

export const resetGiftPassword = async (
    password,
    newpassword,
    newpasswordConfirm,
    token
) => {
    const url = '/money/bonus/password';
    const data = {
        password: password,
        newpassword: newpassword,
        newpasswordConfirm: newpasswordConfirm
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.PUT(url, data, headers);
};
