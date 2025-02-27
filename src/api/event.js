import fetchService from '../utils/fetchService';

const path = 'event';

export const invite = async (params) => {
    return fetchService.post(`${path}/invite`, params);
};

export const list = async () => {
    return fetchService.get(`${path}/invite/list`);
};

export const listForEvent = async () => {
    return fetchService.get(`${path}/invite/listforevent`);
};
