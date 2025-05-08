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

// 金庫存取存入
export const operateVault = async (params) => {
    return fetchService.post(`${path}/manager/cashboxoperate`, params);
};

// 會長副會長許可用戶
export const reviewallow = async (params) => {
    return fetchService.post(`${path}/manager/reviewallow`, params);
};

// 審核人員名單
export const reviewlist = async (params) => {
    return fetchService.post(`${path}/manager/reviewlist`, params);
};

// 俱樂部連結
export const invitelink = async (params) => {
    return fetchService.post(`${path}/invitelink`, params);
};
