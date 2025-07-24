<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { telegramLogin } from '@/api/account';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const router = useRouter();
const route = useRoute();
const error = ref('');
const uStore = useUserInfoStore();

onMounted(async () => {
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
    // 處理Telegram驗證成功後傳回的參數
    const query = Object.fromEntries(
        new URLSearchParams(window.location.search)
    );

    if (!query.id || !query.hash) {
        error.value = '登入失敗';
        return;
    }

    const payload = {
        ...utmParams,
        device_id: '', // 若有裝置ID可填，否則空
        telegram_user_profile: query,
        platform_code: '00000000-0000-0000-0000-000000000000' // 暫定固定 UUID
    };

    try {
        const res = await telegramLogin(payload);
        if (!res.data.data) return;
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;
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
    } catch (e) {
        error.value = '登入失敗，請稍後再試';
    }
});
</script>
