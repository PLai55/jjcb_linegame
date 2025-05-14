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
// 會長副會長拒絕用戶
export const reviewreject = async (params) => {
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
// 公會編輯
export const editinfo = async (params) => {
    return fetchService.post(`${path}/manager/editinfo`, params);
};

// 會員捐獻
export const donate = async (params) => {
    return fetchService.post(`${path}/member/donate`, params);
};

// 會員捐獻紀錄
export const donatehistory = async (params) => {
    return fetchService.post(`${path}/member/donatehistory`, params);
};

// 查詢輸贏報表
export const winlosereport = async (params) => {
    return fetchService.post(`${path}/manager/winlosereport`, params);
};

// 指定會員階級(會員或是副會長)
export const modifyvice = async (params) => {
    return fetchService.post(`${path}/manager/modifyvice`, params);
};

// 用邀請碼查詢俱樂部資訊
export const getinfosimple = async (params) => {
    return fetchService.post(`${path}/getinfosimple`, params);
};
