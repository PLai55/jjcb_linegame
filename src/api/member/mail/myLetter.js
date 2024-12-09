import apiService from '@/api/apiService';

export const myLetter = async (mailId, token) => {
    const url = `/event/letter?ID=${mailId}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
