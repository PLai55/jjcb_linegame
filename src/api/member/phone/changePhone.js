import apiService from '@/api/apiService';

export const changePhone = async (phone, token) => {
    const url = '/member/member/phone';
    const data = {
        phone: phone
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
