import apiService from '@/api/apiService';

// 設定&重設 贈禮密碼(By SMS Code)
export const setGiftPassword = async (
    secret,
    code,
    password,
    passwordConfirm,
    token
) => {
    const url = '/money/bonus/password';
    const data = {
        secret: secret,
        code: code,
        password: password,
        passwordConfirm: passwordConfirm
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
