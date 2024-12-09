import apiService from '@/api/apiService';

export const announcement = async (token) => {
    const url = '/event/announcement';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
