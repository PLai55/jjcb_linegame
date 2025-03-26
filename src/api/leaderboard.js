import fetchService from '@/utils/fetchService';

const path = 'leaderboard';

/** 取得排行榜資料 */
export const info = async (params) => {
    return fetchService.post(`${path}/info`, params);
};

/** 取得排行榜資料快照 */
export const officialInfo = async (params) => {
    return fetchService.post(`${path}/official/info`, params);
};
