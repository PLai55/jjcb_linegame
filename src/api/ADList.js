import fetchService from '@/utils/fetchService';
const path = 'ad';

// 廣告資訊
export const ADInfo = async () => {
    return fetchService.get(`${path}/list`);
};
