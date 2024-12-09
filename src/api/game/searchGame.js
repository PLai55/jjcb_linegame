import apiService from '@/api/apiService';

export const searchGame = async (word) => {
    const url = `/game/gamelist/search?search=${word}`;

    return apiService.GET(url);
};
