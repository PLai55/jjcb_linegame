import apiService from '@/api/apiService';

const path = 'api/v1/account';

export const lineAuth = async () => {
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const redirectUri = import.meta.env.VITE_LINE_REDIRECT_URI;
    const state = 'noCSRF';
    const scope = 'profile openid email';

    const loginUrl = `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scope}`;

    window.location.href = loginUrl;
};

export const getLineToken = async (params) => {
    return apiService.post('https://api.line.me/oauth2/v2.1/token', params, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
};

export const getLineUserProfile = async (accessToken) => {
    return apiService.get('https://api.line.me/v2/profile', {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
};

export const lineLogin = async (params) => {
    return apiService.post(`${path}/linelogin`, params, {
        baseURL: import.meta.env.VITE_OFFICIAL_API_URL
    });
};

export const userLogout = async (params) => {
    return apiService.post(`${path}/logout`, params, {
        baseURL: import.meta.env.VITE_OFFICIAL_API_URL
    });
};
