import apiService from '@/api/apiService';

// 遊戲紀錄
export const myGameLog = async (token, startTime, endTime, gameGroup) => {
    const url = `/game/log/betlist?startTime=${startTime}&endTime=${endTime}&gameGroup=${gameGroup}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
