import fetchService from '../utils/fetchService';

const path = 'api/v1/event';

export const invite = async (params) => {
    return fetchService.post(`${path}/invite`, params);
};
