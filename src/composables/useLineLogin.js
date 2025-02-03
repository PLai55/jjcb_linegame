import {
    getLineToken,
    getLineUserProfile,
    lineAuth,
    lineLogin
} from '@/api/login/line';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

export function useLineLogin() {
    const uStore = useUserInfoStore();

    const handleLineCallback = async () => {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');

        if (!code) {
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
        const payload = {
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
        } catch (err) {
            console.error(err);
        }
    };

    return {
        handleLineCallback,
        fetchLineToken,
        handleUserProfile
    };
}
