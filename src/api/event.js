import fetchService from '../utils/fetchService';

const path = 'event';

// 驗證邀請碼，綁定邀請碼(輸入別人的邀請碼)
export const invite = async (params) => {
    return fetchService.post(`${path}/invite`, params);
};

// 受邀請列表
export const list = async (startTime, endTime) => {
    return fetchService.get(
        `${path}/invite/list?start_time=${startTime}&end_time=${endTime}`
    );
};

// 找出被我邀請的活動用戶列表
export const listForEvent = async (params) => {
    return fetchService.get(
        `${path}/invite/listforevent?start_time=${params.start_time}&end_time=${params.end_time}`
    );
};

// 取得活動列表
export const eventList = async () => {
    return fetchService.get(`${path}/list`);
};

// 取得活動搖錢樹目前狀態
export const moneyTreeInfo = async () => {
    return fetchService.post(`${path}/moneytree/info`);
};

// 領取搖錢樹
export const moneyTreeReceive = async () => {
    return fetchService.post(`${path}/moneytree/receive`);
};
