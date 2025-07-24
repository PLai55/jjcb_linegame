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
    const query = route.query;
    console.log('Telegram 回傳內容:', query);

    const user = {
        id: query.id,
        first_name: query.first_name,
        last_name: query.last_name,
        username: query.username,
        photo_url: query.photo_url,
        auth_date: query.auth_date,
        hash: query.hash
    };

    if (!query.id || !query.hash) {
        error.value = '登入失敗';
        return;
    }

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
        device_id: '', // 若有裝置 ID 可加
        telegram_user_profile: user,
        platform_code: '00000000-0000-0000-0000-000000000000'
    };

    try {
        const res = await telegramLogin(payload);
        const resultData = res?.data?.data;
        if (!resultData) return;

        uStore.setOfficialProfile(resultData);
        uStore.isLoggin = true;

        const { is_new } = resultData;

        // Google Tag Manager 追蹤登入事件
        if (import.meta.env.PROD) {
            gtm.trackEvent({
                event: 'login',
                category: 'login',
                uid: user.id
            });

            if (is_new) {
                if (utmParams.utm_source === 'x') {
                    gtm.trackEvent({
                        event: 'new_register',
                        category: 'register',
                        uid: user.id
                    });
                } else {
                    fbq('track', 'CompleteRegistration', {
                        content_name: '會員註冊',
                        status: '成功'
                    });
                }
            }
        }

        // 登入完成後導回首頁
        router.push('/');
    } catch (err) {
        console.error('登入錯誤:', err);
    }
});
</script>
