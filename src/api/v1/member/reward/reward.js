import fetchService from '../../fetchService';

const path = 'api/v1/reward';

export const verifyRewardCode = async (data) => {
    return fetchService.post(`${path}/verifyrewardcode`, data);
};
