import fetchService from '@/utils/fetchService';

const path = 'game';

/** 取得遊戲列表 */
export const getGameList = async (params) => {
    return fetchService.get(
        `${path}/list?type=${params.type}&page=${params.page}&size=${params.size}`
    );
};

/** 官網取得遊戲列表 (不須登入) */
export const getOfficialGameList = async (params) => {
    return fetchService.get(
        `${path}/official/list?type=${params.type}&page=${params.page}&size=${params.size}`
    );
};

/** 取得第三方遊戲入口連結 */
export const getGameTicket = async (params) => {
    return fetchService.get(
        `${path}/ticket?id=${params.id}&game_type=${params.gameType}&locale=${params.locale}`
    );
};

/** 通知server 進入遊戲 */
export const enterGame = async () => {
    return fetchService.post(`${path}/enter`);
};

/** 通知server 退出遊戲 */
export const leaveGame = async (params) => {
    return fetchService.post(`${path}/leave`, params);
};

/** 通知server 轉出遊戲幣至帳戶 */
export const exchangeCoin = async () => {
    return fetchService.post(`${path}/exchange`);
};

export const log = async (params) => {
    return fetchService.get(
        `${path}/log?start_time=${params.start_time}&end_time=${params.end_time}`
    );
};

// /** 取得公會金幣餘額 */
// export const getGuildGold = async () => {
//     return fetchService.get(`${path}/guild/gold`);
// };

// /** 會長存入金庫 */
// export const depositGuildGold = async (amount) => {
//     return fetchService.post(`${path}/guild/deposit`, { amount });
// };

// /** 會長提領金庫金幣 */
// export const withdrawGuildGold = async (amount) => {
//     return fetchService.post(`${path}/guild/withdraw`, { amount });
// };

// /** 會員捐獻金幣 */
// export const donateToGuild = async (amount) => {
//     return fetchService.post(`${path}/guild/donate`, { amount });
// };
