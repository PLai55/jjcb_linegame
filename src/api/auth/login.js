import apiService from '@/api/apiService';

export const login = async (account, password) => {
    const url = '/member/authorize/login';
    const data = {
        account: account,
        password: password,
        deviceID: '567',
        platform: '1',
        domain: '333'
    };

    return apiService.POST(url, data);
};
