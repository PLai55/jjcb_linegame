import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useGtm } from '@gtm-support/vue-gtm';
import { useRoute } from 'vue-router';
import { telegramLogin } from '@/api/account';
import router from '@/router';
import { showLoading, hideLoading } from '@/components/feedback/loadingService';

export function useTelegramLogin() {
    const route = useRoute();
    const uStore = useUserInfoStore();
    const gtm = useGtm();

    const handleTelegramLogin = async (telegramUserProfile, isPlayNow) => {
        showLoading();

        // utm 與 club 參數
        const utmParams = {
            utm_source: sessionStorage.getItem('utm_source'),
            utm_medium: sessionStorage.getItem('utm_medium'),
            utm_campaign: sessionStorage.getItem('utm_campaign'),
            utm_term: sessionStorage.getItem('utm_term'),
            utm_content: sessionStorage.getItem('utm_content'),
            utm_id: sessionStorage.getItem('utm_id'),
            club_code: sessionStorage.getItem('club_code')
        };

        const payload = {
            ...utmParams,
            device_id: '', // 若有裝置ID可填，否則空
            telegram_user_profile: telegramUserProfile,
            platform_code: '00000000-0000-0000-0000-000000000000' // 暫定固定 UUID
        };

        try {
            const res = await telegramLogin(payload);
            const resultData = res.data?.data;

            if (!resultData) {
                console.warn('登入資料無效');
                return;
            }

            // 記錄登入狀態與資料
            uStore.setOfficialProfile(resultData);
            uStore.isLoggin = true;

            // 儲存 token
            sessionStorage.setItem('token', resultData.token);

            // 若來自 play-now 分流，導入大廳
            if (route.path.startsWith('/play-now')) {
                router.push('/play-now/lobby');
            }

            if (!import.meta.env.PROD) return;

            const { is_new } = resultData;

            // Google Tag Manager 登入事件
            await new Promise((resolve) => {
                gtm.trackEvent({
                    event: 'login',
                    category: 'login',
                    uid: telegramUserProfile.id || telegramUserProfile.userId
                });
                resolve();
            });

            // 若為新用戶，追蹤註冊事件
            if (is_new) {
                if (utmParams.utm_source === 'x') {
                    await new Promise((resolve) => {
                        gtm.trackEvent({
                            event: 'new_register',
                            category: 'register',
                            uid: telegramUserProfile.id
                        });
                        resolve();
                    });
                } else {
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
            console.error('Telegram 登入錯誤:', err);
        } finally {
            hideLoading();
        }
    };

    return {
        handleTelegramLogin
    };
}
