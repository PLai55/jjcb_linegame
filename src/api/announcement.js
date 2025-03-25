import fetchService from '@/utils/fetchService';

const path = 'announcement';

// 取得公告
export const list = async () => {
    return fetchService.get(`${path}/list`);
};
