import fetchService from '../utils/fetchService';

const path = 'api/v1/friend';

export const add = async (params) => {
    return fetchService.post(`${path}/add`, params);
};

export const confrim = async (params) => {
    return fetchService.post(`${path}/confirm`, params);
};

export const del = async (params) => {
    return fetchService.post(`${path}/del`, params);
};

export const list = async (params) => {
    return fetchService.post(`${path}/list`, params);
};
