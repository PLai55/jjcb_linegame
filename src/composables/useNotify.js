import NotifyPopup from '@/components/play-now/popup/NotifyPopup.vue';
import { notifyTitle } from '@/utils/notify';
import { useDynamicPopup } from './useDynamicPopup';
import { useThirdPartyLogin } from './useThirdPartyLogin';

export function useNotify() {
    const { handleLogout } = useThirdPartyLogin();
    const { openPopup } = useDynamicPopup();

    const notifyActions = {
        offline: async () => {
            await handleLogout();
            openPopup(NotifyPopup, { message: notifyTitle.offline });
        },
        relogin: async () => {
            await handleLogout();
            openPopup(NotifyPopup, { message: notifyTitle.relogin });
        }
    };

    const handleNotify = async (type) => {
        if (notifyActions[type]) {
            await notifyActions[type]();
        }
    };

    return {
        handleNotify
    };
}
