import apiService from '@/api/apiService';

// 今日贏分
export const myWinAmount = async (startTime, endTime, token) => {
    const url = `/game/log/betlist/winamount?startTime=${startTime}&endTime=${endTime}`;

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
