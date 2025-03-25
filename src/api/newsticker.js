import fetchService from '@/utils/fetchService';

const path = 'newsticker';

// 取得跑馬燈
export const list = async () => {
    return fetchService.get(`${path}/list`);
};
