import apiService from '@/api/apiService';

// 測試用 API
// 後端產 token 都暫時先用 userid 39199 去產
export const agoraToken = async (token) => {
    const url = '/member/member/agoraToken';
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.request('get', url, {}, headers);
};
