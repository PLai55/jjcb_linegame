<script setup>
import { ref, watch, defineAsyncComponent, computed } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { useCountdownStore } from '@/stores/useCountdownStore';
import { setPassword, sendverificationCode } from '@/api/gift';
import { useReminderPopup } from '@/composables/useReminderPopup';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { validateGiftPassword } from '@/utils/common';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const emit = defineEmits(['openPopupMidair', 'close']);
const { showReminder } = useReminderPopup();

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
    setSound(normalBtnSound, isSoundsOpen);
    if (newPassword.value === '') {
        await showReminder('請輸入新密碼');
        return;
    }

    if (!isValid.value) {
        await showReminder('請確認新密碼是否設定正確');
        return;
    }
    try {
        startCountdown();
        showReminder('驗證碼已發送');
        await sendverificationCode();
    } catch (error) {
        console.error('Fetching API  Error: ', error);
    }
};

// input 輸入錯誤
const passwordError = ref('');
const isValid = ref(false);

// 檢查新密碼輸入是否一致
watch([newPassword, newPasswordConfirm], ([newPwd, newPwdConfirm]) => {
    if (!newPwd || !newPwdConfirm) {
        passwordError.value = '';
        isValid.value = false;
        return;
    }

    // 先檢查密碼格式是否正確
    if (!validateGiftPassword(newPwd)) {
        passwordError.value = '密碼格式錯誤，請輸入 4~8 碼英數字';
        isValid.value = false;
        return;
    }

    // 檢查新密碼與確認密碼是否一致
    if (newPwd !== newPwdConfirm) {
        passwordError.value = '密碼不一致';
        isValid.value = false;
    } else {
        passwordError.value = true; // 驗證通過
        isValid.value = true;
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
        if (code === constant.ResponseCode.Success) {
            await showReminder('贈禮密碼已重新設定').then(() => {
                const uStore = useUserInfoStore();
                uStore.officialProfile.giftStatus = constant.GiftStatus.enabled;
                emit('close');
            });
        }
    } catch (error) {
        showReminder('驗證碼錯誤，請重新操作');
        console.error(error);
    }
};
</script>
<template>
    <div class="text-sm">
        <form action="" class="content-wrapper flex flex-col gap-y-2">
            <div class="text-base text-[#7D523D] font-bold pt-2">
                請輸入簡訊驗證碼
            </div>
            <div class="flex px-5 mt-5 gap-4 justify-end">
                <input
                    inputmode="numeric"
                    type="text"
                    autocomplete="one-time-code"
                    v-model="verificationCode"
                    placeholder="請輸入驗證碼"
                />
                <GenericBtn
                    :color="'newRed'"
                    size="mini"
                    :text="btnText"
                    :btn-fn="sendVerificationCode"
                    :disabled="countdown > 0"
                    v-bind:is-platinum-btn="true"
                />
            </div>
            <div class="element">
                <div>設定新密碼：</div>
                <input
                    type="password"
                    v-model="newPassword"
                    minlength="4"
                    maxlength="8"
                    placeholder="請設定英文或數字共4~8碼"
                    autocomplete="new-password"
                />
            </div>
            <div class="element">
                <div>確認新密碼：</div>
                <div class="flex flex-col">
                    <input
                        type="password"
                        v-model="newPasswordConfirm"
                        placeholder="請再次輸入新密碼"
                        autocomplete="current-password"
                        minlength="4"
                        maxlength="8"
                    />
                    <span
                        v-if="passwordError"
                        class="text-red-500 text-xs mt-1 text-left"
                    >
                        {{ passwordError }}
                    </span>
                </div>
            </div>
        </form>
        <GenericBtn
            class="mt-10"
            :color="'newCoffee'"
            size="normal"
            text="確定"
            :btn-fn="confirm"
            :is-platinum-btn="true"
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
    background-color: #fff;
    border-radius: 5px;
    padding: 10px 20px;
    color: #000;
    width: 100%;
    outline: 1px solid #c59d87;
    text-align: left;
    &::placeholder {
        color: #999999;
    }
}

.element {
    display: flex;
    padding-left: 10px;
    padding-right: 10px;
    align-items: center;
    color: #7d523d;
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
