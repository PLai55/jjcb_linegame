import apiService from '@/api/apiService';

export const ranking = async () => {
    const url = 'money/member/rank';

    return apiService.GET(url);
};
