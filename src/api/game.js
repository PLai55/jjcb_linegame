import fetchService from '@/utils/fetchService';

const path = 'game';

/** 取得遊戲列表 */
export const getGameList = async (params) => {
    return fetchService.get(
        `${path}/list?type=${params.type}&page=${params.page}&size=${params.size}&provider=${params.provider}`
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

/** 取遊戲類型列表和圖片 */
export const listGameType = async () => {
    return fetchService.get(`${path}/listgametype`);
};

/** 取供應商列表 */
export const listProvider = async () => {
    return fetchService.get(`${path}/listprovider`);
};
