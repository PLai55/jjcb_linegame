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

    console.log(query);
    if (!query.id || !query.hash) {
        error.value = '登入失敗';
        return;
    }

    const payload = {
        ...utmParams,
        device_id: '', // 若有裝置ID可填，否則空
        telegram_user_profile: user,
        platform_code: '00000000-0000-0000-0000-000000000000' // 暫定固定 UUID
    };

    try {
        const res = await telegramLogin(payload);
        console.log(res.data.data);
        if (!res.data.data) return;
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;
        router.push('/play-now/lobby');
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
        console.error(e);
    }
});
</script>
