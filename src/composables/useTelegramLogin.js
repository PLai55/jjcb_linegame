import { telegramLogin } from '@/api/account';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useGtm } from '@gtm-support/vue-gtm';

export const handleTelegramLogin = async (user, route, router) => {
    const uStore = useUserInfoStore();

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
        telegram_user_profile: user,
        platform_code: '00000000-0000-0000-0000-000000000000' // 暫定固定 UUID
    };

    try {
        const res = await telegramLogin(payload);
        if (!res.data.data) return;
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;

        route.path.startsWith('/play-now')
            ? router.push('/play-now/lobby')
            : router.push('/');

        if (!import.meta.env.PROD) return;
        
    } catch (e) {
        console.error(e);
    }
};
