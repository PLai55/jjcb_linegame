import apiService from '@/api/apiService';

// 遊戲投注統計
export const myGameLogBetlistByGame = async (startTime, endTime, token) => {
    const url = `/game/log/betlist/bygame?startTime=${startTime}&endTime=${endTime}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
