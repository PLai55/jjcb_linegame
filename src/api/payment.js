import fetchService from '@/utils/fetchService';

export const deposit = async (code) => {
    const url = 'payment/gash/deposit';
    const data = {
        code: code
    };
    return fetchService.POST(`${url}`, data);
};
