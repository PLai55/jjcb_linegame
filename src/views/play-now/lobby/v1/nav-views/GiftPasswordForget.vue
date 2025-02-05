<script setup>
import { ref, watch, defineAsyncComponent, computed } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { sendVerifyCode } from '@/api/member/gift/password/sendVerifyCode';
import { setGiftPassword } from '@/api/member/gift/password/setGiftPassword';
import { useCountdownStore } from '@/stores/useCountdownStore';
import { setPassword, sendverificationCode } from '@/api/v1/gift';
import { showReminder } from '@/components/popup/popupService';
import constant from '@/utils/constant';

const emit = defineEmits(['openPopupMidair']);

const verificationCode = defineModel('verificationCode', {
    default: ''
});
const newPassword = defineModel('newPassword', {
    default: ''
});
const newPasswordConfirm = defineModel('newPasswordConfirm', {
    default: ''
});

const countdownStore = useCountdownStore();
const { countdown, countdownTimer } = storeToRefs(countdownStore);

const btnText = computed(() => {
    return countdownStore.countdown > 0
        ? `重新發送(${countdownStore.countdown}s)`
        : '發送驗證碼';
});

const startCountdown = () => {
    if (!countdownTimer.value) {
        countdownStore.startCountdown();
        return;
    }
    if (countdown.value <= 0) {
        countdownStore.resetCountdown();
    }
};

const sendVerificationCode = async () => {
    try {
        startCountdown();

        const result = await sendverificationCode();
        const { code } = result.data;
        if (code !== constant.ResponseCode.Success) {
            await showReminder(constant.ErrorCodeMessage[code]);
            return;
        }
        await showReminder('驗證碼已發送');
    } catch (error) {
        console.error('Fetching API  Error: ', error);
    }
};

// input 輸入錯誤
const passwordError = ref('');

// 檢查新密碼輸入是否一致
watch([newPassword, newPasswordConfirm], ([newPwd, newPwdConfirm]) => {
    // 檢查兩個欄位都有值時才進行比對
    if (newPwd && newPwdConfirm) {
        if (newPwd !== newPwdConfirm) {
            passwordError.value = '密碼不一致';
        } else {
            passwordError.value = '';
        }
    } else {
        passwordError.value = '';
    }
});

const confirm = async () => {
    try {
        const result = await setPassword({
            newPassword: newPassword.value,
            newPasswordConfirm: newPasswordConfirm.value,
            verificationCode: verificationCode.value
        });

        const { code } = result.data;

        if (code !== constant.ResponseCode.Success) {
            emit(
                'openPopupMidair',
                null,
                defineAsyncComponent(() => import('./GiftPwdFail.vue')),
                {
                    errorMsg: response.msg
                }
            );
            return;
        }

        emit(
            'openPopupMidair',
            null,
            defineAsyncComponent(() => import('./GiftPwdSuccess.vue')),
            {
                msg: '贈禮密碼已完成'
            }
        );
        uStore.officialProfile.giftStatus = constant.GiftStatus.enabled;
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};
</script>
<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px] flex flex-col gap-1"
    >
        <div class="text-[16px]">請輸入簡訊驗證碼</div>
        <div class="flex px-5 mt-5 gap-4 justify-end">
            <input v-model="verificationCode" placeholder="請輸入驗證碼" />
            <GenericBtn
                color="purple"
                size="mini"
                :text="btnText"
                :btn-fn="sendVerificationCode"
                :disabled="countdown > 0"
            />
        </div>
        <div class="element mt-8">
            <div>設定新密碼：</div>

            <input
                type="password"
                v-model="newPassword"
                placeholder="請輸入英文或數字4~8碼"
            />
        </div>
        <div class="element">
            <div>確認新密碼：</div>
            <div class="flex flex-col">
                <input
                    type="password"
                    v-model="newPasswordConfirm"
                    placeholder="請再次輸入新密碼"
                />
                <span
                    v-if="passwordError"
                    class="text-red-500 text-xs mt-1 text-left"
                >
                    {{ passwordError }}
                </span>
            </div>
        </div>
        <GenericBtn
            class="mt-10"
            color="green"
            size="mini"
            text="確定"
            :btn-fn="confirm"
            :disabled="!!passwordError || verificationCode === ''"
        />
    </div>
</template>
<style scoped>
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}

input {
    flex: 1 1 60%;
    background-color: #d5c1e4;
    border-radius: 5px;
    padding: 10px 20px;
    color: #826c8c;
    width: 100%;
    outline: 1px solid #a888b4;
    text-align: left;
    &::placeholder {
        color: #826c8c;
    }
}

.element {
    display: flex;
    padding-left: 10px;
    padding-right: 10px;
    align-items: center;
    /* 第一個div靠左 */
    & > div:nth-child(1) {
        flex: 1 1 20%;
        text-align: left;
    }
    /* 第二個div（底下沒有子物件的話）直接做成框 */
    & > div:nth-child(2):not(:has(*)) {
        background-color: #522b33;
        border-radius: 5px;
        padding: 10px 20px;
    }
    /* 第二個div */
    & > div:nth-child(2) {
        flex: 1 1 60%;
    }
}
</style>
