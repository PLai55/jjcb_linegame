<script setup>
import { nextTick, onMounted, ref, watch } from 'vue';
import { lineLogin, getLineToken, getLineUserProfile } from '@/api/account';
import LobbyHeader from '@/components/play-now/main-template/LobbyHeader';
import MainContent from '@/components/play-now/main-template/MainContent';
import LobbyFooter from '@/components/play-now/main-template/LobbyFooter';
import { useLoading } from '@/vue-hooks/useLoading';
import { useRouter } from 'vue-router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { showReminder } from '@/components/play-now/popup/popupService';
import constant from '@/utils/constant';

const { isLoaded, registerChild, setChildLoaded } = useLoading('parent');
const uStore = useUserInfoStore();
const chatStore = useChatServiceStore();
const router = useRouter();

registerChild('header');
registerChild('main');
registerChild('footer');
const loading = ref(true);
const gameLoading = ref(false);
const newbiePopup = ref(false);

const handleLineCallback = async () => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (!code) {
        return;
    }

    try {
        const tokenResult = await fetchLineToken(code);
        if (tokenResult) {
            await handleUserProfile(tokenResult);
        }
    } catch (err) {
        console.error(err);
    }
};

const fetchLineToken = async (code) => {
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const clientSecret = import.meta.env.VITE_LINE_CLIENT_SECRET;
    const redirectUri = window.location.pathname.includes('/play-now')
        ? import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI
        : import.meta.env.VITE_LINE_REDIRECT_URI;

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
    if (!localStorage.getItem('token')) {
        localStorage.setItem('token', JSON.stringify(tokenResult));
    }

    try {
        const response = await getLineUserProfile(accessToken);
        if (response.data) {
            uStore.setLineProfile(response.data);

            await handleLineLogin(tokenResult, response.data);
            // 清除 query string
            router.replace({ path: window.location.pathname, query: {} });
        }
    } catch (err) {
        console.error(err);
        await showReminder('登入失敗，請重新登入').then(() => {
            localStorage.removeItem('token');
            router.push('/play-now/login');
        });
    }
};

const handleLineLogin = async (tokenResult, userProfile) => {
    const payload = {
        device_id: '',
        id_token: tokenResult.id_token,
        line_user_profile: {
            displayName: userProfile.displayName,
            userId: userProfile.userId,
            pictureUrl: userProfile.pictureUrl,
            statusMessage: userProfile.statusMessage
        },
        platform_code: '00000000-0000-0000-0000-000000000000',
        utm: localStorage.getItem('utm') || ''
    };

    try {
        const res = await lineLogin(payload);
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;

        localStorage.setItem('isLoggin', true);

        const { is_new_register } = res.data.data;

        if (is_new_register) {
            if (payload.utm == 'x') {
                // x tracking new register event
                window.twq('event', 'tw-p5atg-p5dbn', {});
            } else {
                fbq('track', 'CompleteRegistration', {
                    content_name: '會員註冊',
                    status: '成功'
                });
            }
        }

        if (localStorage.getItem('utm_source')) {
            localStorage.removeItem('utm_source');
        }
    } catch (err) {
        const { code } = err.response.data;
        if (code === constant.ResponseCode.ErrorCodeAccountDisabled) {
            await showReminder(constant.ErrorCodeMessage[code]);
            window.location.href = '/play-now/login';
        }
        console.error(err);
    }
};

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

const handleGameLoading = (value) => {
    gameLoading.value = value;
};

onMounted(async () => {
    const token = localStorage.getItem('token');
    const { isLoggin } = storeToRefs(uStore);
    if (token && !isLoggin.value) {
        const parseToken = JSON.parse(token);
        await handleUserProfile(parseToken);
    } else {
        await handleLineCallback();
    }
    await nextTick(() => {
        newbiePopup.value = true;
    });

    chatStore.start();
});
</script>

<template>
    <div
        class="lobby-wrapper game max-w-450 h-dvh mx-auto"
        v-if="uStore.isLoggin"
    >
        <LobbyHeader @componentLoaded="setChildLoaded('header')" />
        <MainContent
            @componentLoaded="setChildLoaded('main')"
            @gameLoading="handleGameLoading"
        />
        <LobbyFooter @componentLoaded="setChildLoaded('footer')" />
    </div>
</template>

<style scoped>
.lobby-wrapper {
    position: relative;
    overflow: hidden;
    /* max-width: 430px; */
    background-image: url('@/assets/images/play-now/lobby-background.png');
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
}

body::-webkit-scrollbar {
    display: none;
    /* 隱藏滾動條 (僅適用於 Webkit 瀏覽器，如 Chrome、Safari) */
}
</style>
