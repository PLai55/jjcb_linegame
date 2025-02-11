import fetchService from '@/utils/fetchService';

const path = 'api/v1/reward';

export const verifyRewardCode = async (data) => {
    return fetchService.post(`${path}/verifyrewardcode`, data);
};

export const fortuneGold = async () => {
    return fetchService.post(`${path}/fortunegold`);
};
