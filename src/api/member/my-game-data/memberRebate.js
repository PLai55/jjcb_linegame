import apiService from '@/api/apiService';

// 退水
export const memberRebate = async (token) => {
    const url = '/game/memberrule/getMemberrebate';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
