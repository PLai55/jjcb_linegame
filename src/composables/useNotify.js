import NotifyPopup from '@/components/play-now/popup/NotifyPopup.vue';
import { notifyTitle } from '@/utils/notify';
import { useLineLogin } from './useLineLogin';
import { usePoup } from './usePopup';

export function useNotify() {
    const { handleLogout } = useLineLogin();
    const { open } = usePoup();

    const notifyActions = {
        mail: async () => {
            await handleLogout();
            open(NotifyPopup, { message: notifyTitle.mail });
        },
        offline: async () => {
            await handleLogout();
            open(NotifyPopup, { message: notifyTitle.offline });
        },
        relogin: async () => {
            await handleLogout();
            open(NotifyPopup, { message: notifyTitle.relogin });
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
