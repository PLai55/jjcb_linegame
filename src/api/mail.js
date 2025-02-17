import fetchService from '@/utils/fetchService';
const path = 'mail';

export const list = async (params) => {
    return fetchService.post(`${path}/list`, params);
};

export const info = async (params) => {
    return fetchService.post(`${path}/info`, params);
};

export const read = async (params) => {
    return fetchService.post(`${path}/read`, params);
};

export const del = async (params) => {
    return fetchService.post(`${path}/del`, params);
};
