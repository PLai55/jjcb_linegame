import apiService from '@/api/apiService';

export const myLetterList = async (page, pageSize, token) => {
    const url = `/event/letter/list?page=${page}&pageSize=${pageSize}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
