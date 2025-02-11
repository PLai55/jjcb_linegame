import fetchService from '../utils/fetchService';

const path = 'api/v1/gift';

// 禮物列表
export const list = async (params) => {
    return fetchService.post(`${path}/list`, params);
};

// 送禮物
export const give = async (params) => {
    return fetchService.post(`${path}/give`, params);
};

// 確認收禮
export const receive = async (params) => {
    return fetchService.post(`${path}/receive`, params);
};

// 設定贈禮密碼
export const setPassword = async (params) => {
    return fetchService.post(`${path}/setpassword`, params);
};

// 修改贈禮密碼
export const sendverificationCode = async (params) => {
    return fetchService.post(`${path}/sendverificationCode`, params);
};

// 關閉贈禮密碼
export const modifyPasswordstatus = async (params) => {
    return fetchService.post(`${path}/modifypasswordstatus`, params);
};

// 贈禮資訊
export const info = async () => {
    return fetchService.post(`${path}/info`);
};

// 收回過期禮物
export const recycle = async (params) => {
    return fetchService.post(`${path}/recycle`, params);
};
