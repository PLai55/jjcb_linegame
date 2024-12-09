import apiService from '@/api/apiService';

// 遊戲廠商列表
export const gameGroupList = async () => {
    const url = `/game/gamegroup/effect/list`;

    return apiService.GET(url);
};
