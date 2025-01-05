import apiService from '@/api/apiService';

export const findNickname = async (nickname, token) => {
    const url = `/member/member/nickname?nickname=${nickname}`;
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
