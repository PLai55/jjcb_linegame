import apiService from '@/api/apiService';

export const gameListByTypes = async (token, gameTypeID) => {
    const url = `/game/gamelist/typeList?gameTypeID=${gameTypeID}`;

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.GET(url, {}, headers);
};
