import apiService from '@/api/apiService';

// 公告
export const announcement = async (token) => {
    const url = '/event/announcement';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
