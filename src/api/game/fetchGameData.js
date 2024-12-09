import apiService from '@/api/apiService';

export const fetchGameData = async (gameID, token) => {
    const url = `/${gameID}&deviceType=2`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
