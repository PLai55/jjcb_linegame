import fetchService from '@/utils/fetchService';

const path = 'club';
// 個人資料
export const getClubInfo = async (params) => {
    return fetchService.post(`${path}/getinfo`, params);
};

// 會員列表
export const memberList = async (params) => {
    return fetchService.post(`${path}/memberlist`, params);
};

// 俱樂部連結
export const inviteLink = async (params) => {
    return fetchService.post(`${path}/invitelink`, params);
};

// 用邀請碼查詢俱樂部資訊
export const getInfoSimple = async (params) => {
    return fetchService.post(`${path}/getinfosimple`, params);
};

// 金庫分配
export const cashboxAssignment = async (params) => {
    return fetchService.post(`${path}/manager/cashboxassignment`, params);
};

// 金庫存取存入
export const cashboxOperate = async (params) => {
    return fetchService.post(`${path}/manager/cashboxoperate`, params);
};

// 金庫操作紀錄
export const cashboxHistory = async (params) => {
    return fetchService.post(`${path}/manager/cashboxhistory`, params);
};

// 會長副會長許可用戶
export const reviewAllow = async (params) => {
    return fetchService.post(`${path}/manager/reviewallow`, params);
};
// 會長副會長拒絕用戶
export const reviewReject = async (params) => {
    return fetchService.post(`${path}/manager/reviewreject`, params);
};

// 審核人員名單
export const reviewList = async (params) => {
    return fetchService.post(`${path}/manager/reviewlist`, params);
};

// 查詢輸贏報表
export const winLoseReport = async (params) => {
    return fetchService.post(`${path}/manager/winlosereport`, params);
};

// 指定會員階級(會員或是副會長)
export const modifyVice = async (params) => {
    return fetchService.post(`${path}/manager/modifyvice`, params);
};

// 公會編輯
export const editInfo = async (params) => {
    return fetchService.post(`${path}/manager/editinfo`, params);
};

// 查詢附屬公會
export const subClubList = async (params) => {
    return fetchService.post(`${path}/manager/subclublist`, params);
};

// 會員捐獻
export const donate = async (params) => {
    return fetchService.post(`${path}/member/donate`, params);
};

// 會員捐獻紀錄
export const donateHistory = async (params) => {
    return fetchService.post(`${path}/member/donatehistory`, params);
};

// 申請加入俱樂部
export const join = async (params) => {
    return fetchService.post(`${path}/member/join`, params);
};

// 確認是否勾選公會權益
export const agreerights = async (params) => {
    return fetchService.post(`${path}/member/agreerights`, params);
};

// 全部公會列表
export const allClubsList = async () => {
    return fetchService.post(`${path}/list`);
};

// 會長交接
export const changeLeader = async (params) => {
    return fetchService.post(`${path}/manager/changeleader`, params);
};

// 剔除會員
export const removeMember = async (params) => {
    return fetchService.post(`${path}/manager/kickmember`, params);
};

// 退出公會
export const leaveClub = async () => {
    return fetchService.post(`${path}/member/leave`);
};

// 加入公會
export const joinClub = async (params) => {
    return fetchService.post(`${path}/member/join`, params);
};

// 建立公會
export const createClub = async (params) => {
    return fetchService.post(`${path}/member/clubcreate`, params);
};

// 確認公會名稱是否重複
export const checkClubNameIsExist = async (params) => {
    return fetchService.post(`${path}/clubnameexist`, params);
};

// 解散公會
export const clubDisband = async () => {
    return fetchService.post(`${path}/manager/dismissclub`);
};

// 會員貢獻排名
export const clubContribution = async (params) => {
    return fetchService.post(`${path}/member/clubmembercontribution`, params);
};

// 公會不須審核開關
export const noNeedApproveSwitch = (params) => {
    return fetchService.post(`${path}/manager/noneedapproveswitch`, params);
};
