import fetchService from '@/utils/fetchService';
const path = 'account';

export const lineAuth = async () => {
    const currentUrl = encodeURIComponent(window.location.href);
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const state = encodeURIComponent(currentUrl);
    const scope = 'profile openid email';
    const origin = window.location.origin;
    const pathname = window.location.pathname;
    let redirectUri;

    if (import.meta.env.VITE_APP_ENV === 'production') {
        // 正式機有兩個域名 用完全相等比較
        if (
            origin === 'https://linegame.9453vip.com' &&
            pathname.includes('/play-now')
        ) {
            redirectUri = import.meta.env.VITE_LINE_REDIRECT_FOR_LINEGAME_URI;
        } else if (
            origin === 'https:/9453vip.com' &&
            pathname.includes('/play-now')
        ) {
            redirectUri = import.meta.env.VITE_LINE_REDIRECT_FOR_9453VIP_URI;
        } else {
            // 沒在遊戲登入頁的話，代表在首頁登入
            redirectUri = import.meta.env.VITE_LINE_REDIRECT_URI;
        }
    } else {
        redirectUri = pathname.includes('/play-now')
            ? import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI
            : import.meta.env.VITE_LINE_REDIRECT_URI;
    }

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
