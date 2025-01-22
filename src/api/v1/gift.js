import fetchService from './fetchService';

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
    return fetchService.post(`${path}/setassword`, params);
};

// 修改贈禮密碼
export const sendverifyicationCode = async (params) => {
    return fetchService.post(`${path}/sendverifyicationCode`, params);
};

// 關閉贈禮密碼
export const modifyPasswordstatus = async (params) => {
    return fetchService.post(`${path}/modifypasswordstatus`, params);
};
