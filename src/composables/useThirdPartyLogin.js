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
import { ref } from 'vue';

export function useThirdPartyLogin() {
    const uStore = useUserInfoStore();
    const isMobile = getUserDevice() === 'mobile';

    // 帳號密碼登入彈窗相關 state
    const showRegisterPopup = ref(false);

    // 共用的 UTM 參數
    const getUtmParams = () => ({
        utm_source: sessionStorage.getItem('utm_source'),
        utm_medium: sessionStorage.getItem('utm_medium'),
        utm_campaign: sessionStorage.getItem('utm_campaign'),
        utm_term: sessionStorage.getItem('utm_term'),
        utm_content: sessionStorage.getItem('utm_content'),
        utm_id: sessionStorage.getItem('utm_id'),
        club_code: sessionStorage.getItem('club_code')
    });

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
            // fbq('trackSingle', '1434037387731680', 'InitiateCheckout',{
            //     content_name: '會員登入',
            //     status: '成功'
            // });
        // }
        // fbq('trackSingle', '968262808793070', 'InitiateCheckout',{
        //     content_name: '會員登入',
        //     status: '成功'
        // });

        // 新用戶註冊追蹤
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

    // ===== LINE 登入相關方法 =====
    const handleLogin = async () => {
        if (isMobile) {
            await handleMobileLogin();
        } else {
            await lineAuth();
        }
    };

    const handleMobileLogin = async () => {
        showLoading();
        try {
            await liff.init({
                liffId: import.meta.env.VITE_LIFF_ID,
                withLoginOnExternalBrowser: true
            });
            await liff.ready;

            const userProfile = await liff.getProfile();
            const idToken = liff.getIDToken();
            const tokenResult = {
                access_token: idToken,
                id_token: idToken
            };

            if (userProfile) {
                uStore.setLineProfile(userProfile);
                await handleLineLogin(tokenResult, userProfile);
                router.push('/play-now/lobby');
            }
        } catch (err) {
            console.error(err);
        } finally {
            hideLoading();
        }
    };

    const handleLineCallback = async () => {
        const route = useRoute();
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        if (!code) {
            if (route.path.startsWith('/play-now'))
                router.push('/play-now/login');
            return;
        }
        try {
            const tokenResult = await fetchLineToken(code);
            if (tokenResult) await handleUserProfile(tokenResult);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchLineToken = async (code) => {
        const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
        const clientSecret = import.meta.env.VITE_LINE_CLIENT_SECRET;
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

        try {
            const result = await getLineToken({
                grant_type: 'authorization_code',
                code,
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
        if (!sessionStorage.getItem('token'))
            sessionStorage.setItem('token', JSON.stringify(tokenResult));
        try {
            const response = await getLineUserProfile(tokenResult.access_token);
            if (response.data) {
                uStore.setLineProfile(response.data);
                await handleLineLogin(tokenResult, response.data);
                return;
            }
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
            platform_code: '00000000-0000-0000-0000-000000000000'
        };

        try {
            const res = await lineLogin(payload);
            uStore.setOfficialProfile(res.data.data);
            uStore.isLoggin = true;
            await trackEvents(userProfile, res.data.data.is_new, utmParams);
        } catch (err) {
            console.error(err);
        }
    };

    // ===== Telegram 登入 =====
    const handleTelegramLogin = async (user) => {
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

            const targetRoute = route.path.startsWith('/play-now')
                ? '/play-now/lobby'
                : '/';
            router.push(targetRoute);
            await trackEvents(user, res.data.data.is_new, utmParams);
        } catch (err) {
            console.error(err);
        }
    };

    // ===== 帳號密碼登入 =====
    const handleAccountLogin = () => {
        showRegisterPopup.value = true;
    };

    // ===== 登出 =====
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
            if (resp.data.code === constant.ResponseCode.Success) {
                const { isLoggin } = storeToRefs(uStore);
                uStore.userLogout();
                isLoggin.value = false;
                router.push('/play-now/login');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return {
        // LINE
        handleLogin,
        handleLineCallback,
        handleUserProfile,
        handleMobileLogin,
        handleLineLogin,

        // Telegram
        handleTelegramLogin,

        // 帳號密碼
        handleAccountLogin,
        showRegisterPopup,

        // 登出
        handleLogout
    };
}
