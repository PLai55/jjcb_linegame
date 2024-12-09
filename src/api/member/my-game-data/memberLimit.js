import apiService from '@/api/apiService';

// 限紅
export const memberLimit = async (token) => {
    const url = '/game/memberrule/getMemberLimit';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
