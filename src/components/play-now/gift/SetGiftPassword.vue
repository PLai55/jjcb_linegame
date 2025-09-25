<script setup>
import { defineAsyncComponent, ref, watch, computed } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { useCountdownStore } from '@/stores/useCountdownStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { setPassword, sendverificationCode } from '@/api/gift';
import constant from '@/utils/constant';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { validateGiftPassword } from '@/utils/common';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const props = defineProps({
    navigateToPage: Function
});

const emit = defineEmits(['openPopupMidair', 'close']);
const { showReminder } = useReminderPopup();

// 設定贈禮密碼的條件: 金鑰/簡訊驗證碼/新密碼/新密碼確認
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

const uStore = useUserInfoStore();

// input 輸入錯誤
const passwordError = ref('');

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
const validateUserStatus = async () => {
    const { officialProfile } = storeToRefs(useUserInfoStore());

    if (
        passwordError.value !== '' ||
        !newPassword.value ||
        !newPasswordConfirm.value
    ) {
        await showReminder('請確認贈禮密碼');
        return false;
    }
    if (!officialProfile.value.phone) {
        await showReminder('尚未完成手機驗證，請先完成手機驗證').then(() => {
            emit('close');
            props.navigateToPage({
                content: defineAsyncComponent(
                    () => import('@/components/play-now/mine/Mine.vue')
                )
            });
        });
        return false;
    }

    return true;
};

const sendVerificationCode = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    const isValid = await validateUserStatus();
    if (!isValid) {
        return;
    }

    try {
        showLoading();
        startCountdown();

        const result = await sendverificationCode();
        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('驗證碼已發送');
        }
    } catch (error) {
        console.error('Fetching API  Error: ', error);
    } finally {
        hideLoading();
    }
};

const confirm = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    try {
        const result = await setPassword({
            newPassword: newPassword.value,
            newPasswordConfirm: newPasswordConfirm.value,
            verificationCode: verificationCode.value
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('贈禮密碼已設定完成').then(() => {
                uStore.officialProfile.giftStatus = constant.GiftStatus.enabled;
                emit('close');
            });
        }
    } catch (error) {
        showReminder('驗證碼錯誤，請重新操作');
    }
};

watch([newPassword, newPasswordConfirm], ([newPwd, newPwdConfirm]) => {
    if (!newPwd || !newPwdConfirm) {
        passwordError.value = '';
        return;
    }

    // 先檢查密碼格式是否正確
    if (!validateGiftPassword(newPwd)) {
        passwordError.value = '密碼格式錯誤，請輸入 4~8 碼英數字';
        return;
    }

    // 檢查新密碼與確認密碼是否一致
    if (newPwd !== newPwdConfirm) {
        passwordError.value = '密碼不一致';
    } else {
        passwordError.value = ''; // 驗證通過
    }
});
</script>
<template>
    <form class="text-sm flex flex-col gap-1 text-[#7D523D] font-medium">
        <div class="element mt-8">
            <div>設定贈禮密碼：</div>
            <input
                type="password"
                v-model="newPassword"
                placeholder="請設定英文或數字共4~8碼"
                minlength="4"
                maxlength="8"
                autocomplete="new-password"
            />
        </div>
        <div class="element">
            <div>再次確認密碼：</div>
            <div class="flex flex-col">
                <input
                    type="password"
                    v-model="newPasswordConfirm"
                    placeholder="請再次輸入新密碼"
                    minlength="4"
                    maxlength="8"
                    autocomplete="current-password"
                />
                <span
                    v-if="passwordError"
                    class="text-red-500 text-xs mt-1 text-left"
                >
                    {{ passwordError }}
                </span>
            </div>
        </div>
        <div class="element">
            <div>請輸入驗證碼：</div>
            <input
                v-model="verificationCode"
                placeholder="請輸入驗證碼"
                autocomplete="one-time-code"
                inputmode="numeric"
            />
        </div>
        <div class="flex px-2 justify-end">
            <GenericBtn
                color="newRed"
                :size="'small'"
                :text="btnText"
                :is-platinum-btn="true"
                :btn-fn="sendVerificationCode"
                :disabled="countdown > 0"
                :is-border-exist="true"
            />
        </div>
        <ul class="flex flex-col mt-2 text-left list-decimal px-10">
            <li>設定贈禮密碼須先完成手機驗證</li>
            <li>系統會以簡訊發送驗證碼至綁定的手機門號</li>
            <li>設定密碼驗證安全有保障</li>
            <li>可隨時輸入贈禮密碼解除設定</li>
        </ul>
        <GenericBtn
            class="mt-2"
            color="newCoffee"
            :size="'normal'"
            text="確定"
            :btn-fn="confirm"
            :is-platinum-btn="true"
            :is-border-exist="true"
            :disabled="!!passwordError || verificationCode === ''"
        />
    </form>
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
    background-color: #fff;
    border-radius: 8px;
    padding: 10px 15px;
    color: #826c8c;
    width: 100%;
    outline: 1px solid #c59d87;
    text-align: left;

    &::placeholder {
        color: #999999;
    }
}

.element {
    display: flex;
    margin-bottom: 10px;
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
