import {
    getLineToken,
    getLineUserProfile,
    lineAuth,
    lineLogin,
    logout
} from '@/api/account';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getUserDevice } from '@/utils/common';
import { useGtm } from '@gtm-support/vue-gtm';
import liff from '@line/liff';
import { useRoute } from 'vue-router';

export function useLineLogin() {
    const route = useRoute();
    const uStore = useUserInfoStore();
    const isMobile = getUserDevice() === 'mobile';

    async function handleLogin() {
        if (isMobile) {
            await handleMobileLogin();
        } else {
            await lineAuth();
        }
    }

    async function handleMobileLogin() {
        showLoading();
        try {
            await liff.init({
                liffId: import.meta.env.VITE_LIFF_ID,
                withLoginOnExternalBrowser: true
            });
            const userProfile = await liff.getProfile();
            const idToken = liff.getIDToken();
            const tokenResult = {
                access_token: idToken,
                id_token: idToken
            };

            if (userProfile) {
                uStore.setLineProfile(userProfile);
                await handleLineLogin(tokenResult, userProfile);
            }

            router.push('/play-now/lobby');
        } catch (err) {
            console.error(err);
        } finally {
            hideLoading();
        }
    }

    const handleLineCallback = async () => {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');

        if (!code) {
            if (route.path.startsWith('/play-now')) {
                router.push('/play-now/login');
            }
            return;
        }

        try {
            const tokenResult = await fetchLineToken(code);
            if (tokenResult) {
                await handleUserProfile(tokenResult, router);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchLineToken = async (code) => {
        const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
        const clientSecret = import.meta.env.VITE_LINE_CLIENT_SECRET;
        // 根據目前域名判斷跳回的網址
        const origin = window.location.origin;
        const pathname = window.location.pathname;

        const isProduction = import.meta.env.VITE_APP_ENV === 'production';
        const isPlayNow = pathname.includes('/play-now');
        let redirectUri;

        // 正式機兩個域名，需各自跳回各自的頁面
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

        try {
            const result = await getLineToken({
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri,
                client_id: clientId,
                client_secret: clientSecret
            });

            return result.data;
        } catch (err) {
            console.error(err);
        }
    };

    const handleUserProfile = async (tokenResult) => {
        const accessToken = tokenResult.access_token;

        if (!sessionStorage.getItem('token')) {
            sessionStorage.setItem('token', JSON.stringify(tokenResult));
        }

        try {
            const response = await getLineUserProfile(accessToken);
            // 如果登入成功
            if (response.data) {
                uStore.setLineProfile(response.data);
                await handleLineLogin(tokenResult, response.data);
                return;
            }

            // 如果失敗，轉到LINE重新登入
            await lineAuth();
        } catch (err) {
            console.error(err);
        }
    };

    const handleLineLogin = async (tokenResult, userProfile) => {
        // 廣告來源
        // const source = sessionStorage.getItem('utm_source');
        const clubCode = sessionStorage.getItem('club_code');
        const utm_source = sessionStorage.getItem('utm_source');
        const utm_medium = sessionStorage.getItem('utm_medium');
        const utm_campaign = sessionStorage.getItem('utm_campaign');
        const utm_term = sessionStorage.getItem('utm_term');
        const utm_content =sessionStorage.getItem('utm_content');
        const utm_id = sessionStorage.getItem('utm_id');
        

        const payload = {
            club_code: clubCode,
            device_id: '',
            id_token: tokenResult.id_token,
            line_user_profile: {
                displayName: userProfile.displayName,
                userId: userProfile.userId,
                pictureUrl: userProfile.pictureUrl,
                statusMessage: userProfile.statusMessage
            },
            platform_code: '00000000-0000-0000-0000-000000000000', // 暫時固定
            utm_source,
            utm_medium,
            utm_campaign,
            utm_term,
            utm_content,
            utm_id
        };

        try {
            const res = await lineLogin(payload);
            uStore.setOfficialProfile(res.data.data);
            uStore.isLoggin = true;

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
                if (utm_source === 'x') {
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

    const handleLogout = async () => {
        try {
            await logout({
                amount_free: uStore.officialProfile.amountFree,
                amount_pay: uStore.officialProfile.amountPay,
                token: uStore.officialProfile.token,
                trace_id: ''
            });
        } catch (err) {
            console.err(err);
        }
    };

    return {
        handleLineCallback,
        handleUserProfile,
        handleMobileLogin,
        handleLineLogin,
        handleLogin,
        handleLogout
    };
}
