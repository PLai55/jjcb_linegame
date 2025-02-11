import fetchService from '../utils/fetchService';

const path = 'api/v1/member';

export const sendSMS = async (params) => {
    return fetchService.post(`${path}/sendsms`, params);
};

export const verifySMS = async (params) => {
    return fetchService.post(`${path}/verifysms`, params);
};

export const information = async () => {
    return fetchService.post(`${path}/information`);
};

export const nowCoin = async () => {
    return fetchService.post(`${path}/nowcoin`);
};

export const search = async (params) => {
    return fetchService.post(`${path}/search`, params);
};

export const paymentLog = async (params) => {
    return fetchService.post(`${path}/paymentlog`, params);
};
