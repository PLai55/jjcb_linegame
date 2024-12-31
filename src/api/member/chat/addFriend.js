import apiService from '@/api/apiService';

export const addFriend = async (avatar, memberID, favatar, token) => {
    const url = '/member/member/friend/add';
    const data = {
        avatar: avatar,
        memberID: memberID,
        favatar: favatar
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
