import apiService from '@/api/apiService';

// 活動
export const promotion = async (token) => {
    const url = '/payment/promotion?type=0';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
