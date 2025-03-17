import fetchService from '@/utils/fetchService';

const path = 'payment/gash';

export const deposit = async (code) => {
    const url = 'payment/gash/deposit';
    const data = {
        code: code
    };
    return fetchService.POST(`${url}`, data);
};
// GASH 商品列表
export const gashCommodity = async () => {
    return fetchService.post(`${path}/gashcommodity`);
};

// GASH 商品活動列表
export const gashEventCommodity = async () => {
    return fetchService.post(`${path}/gasheventcommodity`);
};

// GASH 第二層商品
export const gashWay = async (params) => {
    return fetchService.post(`${path}/gashway`, params);
};

// 是否為首儲
export const first = async () => {
    return fetchService.post(`${path}/first`);
};
