import fetchService from '@/api/v1/fetchService';
const path = 'api/v1/account';

export const lineAuth = async () => {
    const currentUrl = encodeURIComponent(window.location.href);
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const state = encodeURIComponent(currentUrl);
    const scope = 'profile openid email';
    const redirectUri = window.location.pathname.includes('/play-now')
        ? import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI
        : import.meta.env.VITE_LINE_REDIRECT_URI;

    const loginUrl = `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scope}`;

    window.location.href = loginUrl;
};

export const getLineToken = async (params) => {
    return fetchService.post('https://api.line.me/oauth2/v2.1/token', params, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
};

export const getLineUserProfile = async (accessToken) => {
    return fetchService.get('https://api.line.me/v2/profile', {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
};

export const lineLogin = async (params) => {
    return fetchService.post(`${path}/linelogin`, params);
};

export const logout = async (params) => {
    return fetchService.post(`${path}/logout`, params);
};
