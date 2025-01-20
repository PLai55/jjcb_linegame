import fetchService from './fetchService';

const path = 'api/v1/gift';

export const list = async (params) => {
    return fetchService.post(`${path}/list`, params);
};

export const give = async (params) => {
    return fetchService.post(`${path}/give`, params);
};

export const receive = async (params) => {
    return fetchService.post(`${path}/receive`, params);
};
