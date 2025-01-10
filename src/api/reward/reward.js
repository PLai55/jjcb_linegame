import apiService from '@/api/apiService';

const path = 'api/v1/reward';

export const verifyRewardCode = async (data) => {
    return apiService.post(`${path}/verifyrewardcode`, data);
};
