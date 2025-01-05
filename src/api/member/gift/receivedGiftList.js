import apiService from '@/api/apiService';

export const receivedGiftList = async (page, pageSize, token) => {
    const url = `/money/bonus/inlist?page=${page}&pageSize=${pageSize}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
