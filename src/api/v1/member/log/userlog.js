import fetchService from '../../fetchService';
const path = 'api/v1/member';

export const paymentLog = async (params) => {
    console.log('params', params);
    return fetchService.post(`${path}/paymentlog`, params);
};
