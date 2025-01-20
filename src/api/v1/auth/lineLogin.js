import fetchService from '@/api/v1/fetchService';

export const lineLogin = async () => {
    const url = '/api/v1/account/autologin';
    const data = {
        account: 'testAdmin1',
        password: '123456',
        platform_code: '00000000-0000-0000-0000-000000000000'
    };
    console.log(` ${url}`);

    return fetchService.POST(`${url}`, data, {
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
        }
    });
};
