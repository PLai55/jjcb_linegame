import apiService from '@/api/apiService';

export const givenGiftList = async (page, pageSize, token) => {
    const url = `/money/bonus/outlist?page=${page}&pageSize=${pageSize}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
