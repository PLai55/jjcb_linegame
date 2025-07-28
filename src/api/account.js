import { getUserDevice } from '@/utils/common';
import fetchService from '@/utils/fetchService';
import { handleTelegramLogin } from '@/utils/useTelegramLogin';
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
    const pathname = window.location.pathname;
    const isPlayNow = pathname.includes('/play-now');
    const redirectUri = encodeURIComponent(
        isPlayNow
            ? `${origin}/play-now/telegram-login`
            : `${origin}/telegram-login`
    );

    const telegramBotId = import.meta.env.VITE_TELEGRAM_BOT_ID;
    const telegramUrl = `https://oauth.telegram.org/auth?bot_id=${telegramBotId}&origin=${encodeURIComponent(origin)}&request_access=write&return_to=${redirectUri}`;
    const authWindow = window.open(
        telegramUrl,
        '_blink',
        'width=600,height=700'
    );

    if (isPlayNow && getUserDevice() !== 'mobile') {
        // 若是play-now登入時，監聽驗證彈窗並將user資料存入localStorage裡
        window.addEventListener('message', async function handleMessage(event) {
            if (!event.data) return;
            try {
                const eventData = JSON.parse(event.data);
                if (eventData.event === 'auth_result' && eventData.result) {
                    window.removeEventListener('message', handleMessage);
                    this.localStorage.setItem(
                        'auth_result',
                        JSON.stringify(eventData.result)
                    );
                    authWindow?.close();
                    window.location.reload();
                }
            } catch (error) {
                console.error('Error processing Telegram auth message:', error);
            }
        });
    } else {
        // 若official時直接跳轉驗證
        window.location.href = telegramUrl;
    }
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
