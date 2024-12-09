import apiService from '@/api/apiService';

export const deleteLetter = async (mailId, token) => {
    const url = `/event/letter?ID=${mailId}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.DELETE(url, {}, headers);
};
