import fetchService from '@/api/v1/fetchService';

export const deposit = async (amout, paid) => {
    console.log('deposit', amout, paid);
    const url = '/api/v1/payment/gash/deposit';
    /*const data = {
        amout: 0,
        paid: `${paid}`
    };
*/
    const data = {
        amout: 0,
        paid: 'COPGAM05'
    };
    return fetchService.POST(`${url}`, data);
};
