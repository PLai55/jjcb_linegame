import fetchService from '@/utils/fetchService';

const gashPath = 'payment/gash';
const smsePath = 'payment/smse';

export const deposit = async (code) => {
    const url = 'payment/gash/deposit';
    const data = {
        code: code
    };
    return fetchService.POST(`${url}`, data);
};
// GASH 商品列表
export const gashCommodity = async () => {
    return fetchService.post(`${gashPath}/gashcommodity`);
};

// GASH 商品活動列表
export const gashEventCommodity = async () => {
    return fetchService.post(`${gashPath}/gasheventcommodity`);
};

// GASH 第二層商品
export const gashWay = async (params) => {
    return fetchService.post(`${gashPath}/gashway`, params);
};

// 是否為首儲
export const first = async () => {
    return fetchService.post(`${gashPath}/first`);
};

// 速買配建立儲值單號
export const smseDeposit = async (params) => {
    return fetchService.post(`${smsePath}/deposit`, params);
};
