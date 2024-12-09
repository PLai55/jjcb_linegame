import apiService from '@/api/apiService';

export const readLetter = async (mailId, token) => {
    const url = '/event/letter';
    const data = {
        ID: mailId
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.PUT(url, data, headers);
};
