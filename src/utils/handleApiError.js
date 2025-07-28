import { showReminder } from '@/components/play-now/popup/popupService';
import router from '@/router';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import constant from './constant';

export async function handleApiError(error) {
    const { notify } = storeToRefs(useChatServiceStore());
    const { isReLogin } = storeToRefs(useUserInfoStore());
    if (error.status === constant.ResponseCode.ErrorCodeUnauthorized) {
        notify.value.relogin = true;
        isReLogin.value = true;
        console.error('重複登入');
        return;
    }

    if (error.status === constant.ResponseCode.ErrorCodeManyRequest) {
        showReminder(
            constant.ErrorCodeMessage[
                constant.ResponseCode.ErrorCodeManyRequest
            ]
        );
        return;
    }

    if (
        error.response.data.code ===
        constant.ResponseCode.ErrorCodeAccountDisabled
    ) {
        await showReminder(
            constant.ErrorCodeMessage[error.response.data.code]
        ).then(() => {
            router.push('/play-now/login');
        });
        return;
    }

    if (error.status === constant.ResponseCode.ErrorCodeManyRequest) {
        showReminder(
            constant.ErrorCodeMessage[
                constant.ResponseCode.ErrorCodeManyRequest
            ]
        );
        return;
    }

    showReminder(
        constant.ErrorCodeMessage[error.response.data.code] || '操作錯誤'
    );
}
