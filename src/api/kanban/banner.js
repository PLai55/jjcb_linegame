import apiService from '@/api/apiService';

// 活動
export const banner = async (token) => {
    const url = '/event/banner?categortyID=1';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
