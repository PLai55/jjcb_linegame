import fetchService from '@/utils/fetchService';

const path = 'club';
// 個人資料
export const getClubInfo = async (params) => {
    return fetchService.post(`${path}/getinfo`, params);
};

// 會員列表
export const getClubMemberList = async (params) => {
    return fetchService.post(`${path}/memberlist`, params);
};

// 金庫分配
export const assignCashboxToUser = async (params) => {
    return fetchService.post(`${path}/manager/cashboxassignment`, params);
};
