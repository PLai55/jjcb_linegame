import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getUserDevice } from '@/utils/common';
import { useGtm } from '@gtm-support/vue-gtm';
import { useRoute } from 'vue-router';
import { telegramLogin } from '@/api/account';

export function useTelegramLogin() {
    const route = useRoute();
    const uStore = useUserInfoStore();

    const handleTelegramLogin = async (userProfile) => {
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
        // 廣告來源
        const utmParams = {
            utm_source: sessionStorage.getItem('utm_source'),
            club_code: sessionStorage.getItem('club_code')
        };

        const payload = {
            ...utmParams,
            device_id: '',
            telegram_user_profile: userProfile,
            platform_code: '00000000-0000-0000-0000-000000000000' // 暫時固定
        };

        try {
            const res = await telegramLogin(payload);
            if (res.data.data) {
                uStore.setOfficialProfile(res.data.data);
                uStore.isLoggin = true;
                window.location.href.redirectUri;
            }

            if (!import.meta.env.PROD) return;
            const { is_new } = res.data.data;

            // x test event
            await new Promise((resolve) => {
                useGtm().trackEvent({
                    event: 'login',
                    category: 'login',
                    uid: userProfile.userId
                });

                resolve();
            });

            if (is_new) {
                if (utmParams.utm_source === 'x') {
                    // x tracking new register event
                    await new Promise((resolve) => {
                        useGtm().trackEvent({
                            event: 'new_register',
                            category: 'register',
                            uid: userProfile.userId
                        });
                        resolve();
                    });
                } else {
                    // fb tracking new register event
                    await new Promise((resolve) => {
                        fbq('track', 'CompleteRegistration', {
                            content_name: '會員註冊',
                            status: '成功'
                        });
                        resolve();
                    });
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    return {
        handleTelegramLogin
    };
}
