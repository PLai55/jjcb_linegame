import fetchService from '@/utils/fetchService';
const path = 'account';

export const lineAuth = async () => {
    const currentUrl = encodeURIComponent(window.location.href);
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const state = encodeURIComponent(currentUrl);
    const scope = 'profile openid email';
    const origin = window.location.origin;
    const pathname = window.location.pathname;

    const isProduction = import.meta.env.VITE_APP_ENV === 'production';
    const isPlayNow = pathname.includes('/play-now');
    let redirectUri;

    if (isProduction) {
        const redirectMap = {
            'https://linegame.9453vip.com': isPlayNow
                ? import.meta.env.VITE_LINE_REDIRECT_FOR_LINEGAME_URI
                : import.meta.env.VITE_LINE_LINEGAME_REDIRECT_URI,
            'https://9453vip.com': isPlayNow
                ? import.meta.env.VITE_LINE_REDIRECT_FOR_9453VIP_URI
                : import.meta.env.VITE_LINE_9453VIP_REDIRECT_URI
        };

        redirectUri =
            redirectMap[origin] || import.meta.env.VITE_LINE_REDIRECT_URI;
    } else {
        redirectUri = isPlayNow
            ? import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI
            : import.meta.env.VITE_LINE_REDIRECT_URI;
    }

    const loginUrl = `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scope}`;

    window.location.href = loginUrl;
};

export const TelegramAuth = () => {
    const origin = window.location.origin;
    const isProduction = import.meta.env.VITE_APP_ENV === 'production';
    const pathname = window.location.pathname;
    const isPlayNow = pathname.includes('/play-now');

    let redirectUri;

    if (isProduction) {
        const redirectMap = {
            'https://linegame.9453vip.com': isPlayNow
                ? import.meta.env.VITE_LINE_REDIRECT_FOR_LINEGAME_URI
                : import.meta.env.VITE_LINE_LINEGAME_REDIRECT_URI,
            'https://9453vip.com': isPlayNow
                ? import.meta.env.VITE_LINE_REDIRECT_FOR_9453VIP_URI
                : import.meta.env.VITE_LINE_9453VIP_REDIRECT_URI
        };

        redirectUri = encodeURIComponent(
            `${redirectMap[origin] || import.meta.env.VITE_LINE_REDIRECT_URI}/telegram/callback`
        );
    } else {
        redirectUri = encodeURIComponent(
            `${
                isPlayNow
                    ? import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI
                    : import.meta.env.VITE_LINE_REDIRECT_URI
            }/telegram/callback`
        );
    }

    const telegramBotId = import.meta.env.VITE_TELEGRAM_BOT_ID;
    const telegramUrl = `https://oauth.telegram.org/auth?bot_id=${telegramBotId}&origin=${origin}&request_access=write&redirect_uri=${redirectUri}`;

    window.open(telegramUrl, '_blank', 'width=500,height=600');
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

export const telegramLogin = async (params) => {
    return fetchService.post(`${path}/telegramlogin`, params);
};

export const logout = async (params) => {
    return fetchService.post(`${path}/logout`, params);
};
