import { showReminder } from '@/components/play-now/popup/popupService';
import router from '@/router';
import constant from './constant';

export async function handleApiError(error) {
    if (error.status === constant.ResponseCode.ErrorCodeUnauthorized) {
        await showReminder(constant.ErrorCodeMessage[error.status]).then(() => {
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
