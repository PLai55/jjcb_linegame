import apiService from '@/api/apiService';

// 遊戲投注統計
export const myGameLogBetlistByGame = async (
    gameList,
    startTime,
    endTime,
    token
) => {
    const url = `/game/log/betlist/bygame?gameGroup=${gameList}&startTime=${startTime}&endTime=${endTime}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
