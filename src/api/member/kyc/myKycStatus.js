import apiService from '@/api/apiService';

export const myKycStatus = async (token) => {
    const url = '/member/member/bank/phone';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
