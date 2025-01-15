import fetchService from '@/api/v1/fetchService';

export const deposit = async (code) => {
    console.log('deposit', code);
    const url = '/api/v1/payment/gash/deposit';
    const data = {
        code: code
    };
    return fetchService.POST(`${url}`, data);
};
