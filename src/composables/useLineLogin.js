import {
    getLineToken,
    getLineUserProfile,
    lineAuth,
    lineLogin,
    logout,
    telegramLogin as telegramLoginApi
} from '@/api/account';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getUserDevice } from '@/utils/common';
import constant from '@/utils/constant';
import { useGtm } from '@gtm-support/vue-gtm';
import liff from '@line/liff';
import { storeToRefs } from 'pinia';
import { useRoute } from 'vue-router';

// 統一的第三方登入 composable (原 useLineLogin)
export function useLineLogin() {
    const route = useRoute();
    const uStore = useUserInfoStore();
    const isMobile = getUserDevice() === 'mobile';
    // 共用的 UTM 參數獲取
    const getUtmParams = () => ({
        utm_source: sessionStorage.getItem('utm_source'),
        utm_medium: sessionStorage.getItem('utm_medium'),
        utm_campaign: sessionStorage.getItem('utm_campaign'),
        utm_term: sessionStorage.getItem('utm_term'),
        utm_content: sessionStorage.getItem('utm_content'),
        utm_id: sessionStorage.getItem('utm_id'),
        club_code: sessionStorage.getItem('club_code')
    });

    // 共用的追蹤事件處理
    const trackEvents = async (userProfile, isNew, utmParams) => {
        if (!import.meta.env.PROD) return;

        // const userId = userProfile.userId || userProfile.id;

        // if (import.meta.env.PROD) {
        //     // 登入追蹤
        //     await new Promise((resolve) => {
        //         useGtm().trackEvent({
        //             event: 'login',
        //             category: 'login',
        //             uid:  userId
        //         });
        //         resolve();
        //     });
        // }

        // if (import.meta.env.PROD) {
        //     fbq('trackSingle', '1434037387731680', 'InitiateCheckout',{
        //         content_name: '會員登入',
        //         status: '成功'
        //     });
        // }
        // fbq('trackSingle', '968262808793070', 'InitiateCheckout',{
        //     content_name: '會員登入',
        //     status: '成功'
        // });

        // // 新用戶註冊追蹤
        // if (isNew) {
        //     if (import.meta.env.PROD) {
        //         fbq('trackSingle', '1965416197384785', 'CompleteRegistration', {
        //             content_name: '會員註冊',
        //             status: '成功'
        //         });
        //     }
        //     fbq('trackSingle', '968262808793070', 'CompleteRegistration', {
        //         content_name: '會員註冊',
        //         status: '成功'
        //     });
        // }
    };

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
        const utmParams = getUtmParams();

        const payload = {
            ...utmParams,
            device_id: '',
            id_token: tokenResult.id_token,
            line_user_profile: {
                displayName: userProfile.displayName,
                userId: userProfile.userId,
                pictureUrl: userProfile.pictureUrl,
                statusMessage: userProfile.statusMessage
            },
            platform_code: '00000000-0000-0000-0000-000000000000' // 暫時固定
        };

        try {
            const res = await lineLogin(payload);
            uStore.setOfficialProfile(res.data.data);
            uStore.isLoggin = true;

            // 使用統一的追蹤事件處理
            await trackEvents(userProfile, res.data.data.is_new, utmParams);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = async () => {
        try {
            const { stop } = useChatServiceStore();
            stop();

            const resp = await logout({
                amount_free: uStore.officialProfile.amountFree,
                amount_pay: uStore.officialProfile.amountPay,
                token: uStore.officialProfile.token,
                trace_id: ''
            });

            const { code } = resp.data;
            if (code === constant.ResponseCode.Success) {
                const { isLoggin } = storeToRefs(uStore);
                uStore.userLogout();
                isLoggin.value = false;
                router.push('/play-now/login');
            }
        } catch (err) {
            console.error(err);
        }
    };

    // Telegram 登入功能
    const telegramLogin = async (user) => {
        const utmParams = getUtmParams();

        const payload = {
            ...utmParams,
            device_id: '',
            telegram_user_profile: user,
            platform_code: '00000000-0000-0000-0000-000000000000'
        };

        try {
            const res = await telegramLoginApi(payload);
            if (!res.data.data) return;

            uStore.setOfficialProfile(res.data.data);
            uStore.isLoggin = true;

            // 導航處理
            const targetRoute = route.path.startsWith('/play-now')
                ? '/play-now/lobby'
                : '/';
            router.push(targetRoute);

            // 使用統一的追蹤事件處理
            await trackEvents(user, res.data.data.is_new, utmParams);
        } catch (err) {
            console.error('Telegram Login Error:', err);
        }
    };

    return {
        // LINE 登入相關方法
        handleLineCallback,
        handleUserProfile,
        handleMobileLogin,
        handleLineLogin,
        handleLogin,

        // Telegram 登入方法
        telegramLogin,

        // 共用方法
        handleLogout
    };
}
