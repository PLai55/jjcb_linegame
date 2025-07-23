import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useGtm } from '@gtm-support/vue-gtm';
import { useRoute } from 'vue-router';
import { telegramLogin } from '@/api/account';
import router from '@/router';
import { logout } from '@/api/account';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const uStore = useUserInfoStore();
const handleLogout = async () => {
    try {
        const params = {
            amount_free: 0,
            amount_pay: 0,
            token: uStore.officialProfile.token,
            trace_id: ''
        };
        await logout(params);
        uStore.userLogout();
        sessionStorage.removeItem('token');
    } catch (err) {
        console.error(err);
    }
};

export function useTelegramLogin() {
    const route = useRoute();
    const uStore = useUserInfoStore();

    const handleTelegramLogin = async (userProfile, isPlayNow) => {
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
            const resultData = res.data?.data;
            if (!resultData) return;
            localStorage.setItem('TGResponseData', JSON.stringify(resultData));
            uStore.setOfficialProfile(resultData);
            uStore.isLoggin = true;
            if (isPlayNow === 'true') {
                router.push('/play-now/lobby');
                await handleLogout();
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
