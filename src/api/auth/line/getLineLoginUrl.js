import apiService from '@/api/apiService';

export const getLineLoginUrl = async () => {
    const url = '/member/authorize/line/login';

    return apiService.GET(url);
};
