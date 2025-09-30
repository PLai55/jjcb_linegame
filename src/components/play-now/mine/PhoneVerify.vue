<script setup>
import * as api from '@/api/member';
import InputSideLabel from '@/components/data-entry/InputSideLabel';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useCountdownStore } from '@/stores/useCountdownStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, ref } from 'vue';

const emit = defineEmits(['componentLoaded']);
const uStore = useUserInfoStore();
const countdownStore = useCountdownStore();
const { countdown, countdownTimer } = storeToRefs(countdownStore);
const { officialProfile } = storeToRefs(uStore);

const { showReminder } = useReminderPopup();

// 傳送綁定的資料
const newPhone = ref('');
const verifyCode = ref('');

// 手機號碼輸入
const phoneInput = ref('');
const isPhoneValid = ref(false);

const btnText = computed(() => {
    return countdownStore.countdown > 0
        ? `重新發送(${countdownStore.countdown}s)`
        : '發送驗證碼';
});

const isBindPhone = computed(() => {
    return (
        officialProfile.value.phone !== '' && officialProfile.value.vip !== 0
    );
});

const maskPhoneNumber = computed(() => {
    const phone = officialProfile.value.phone;
    if (phone !== '') {
        return phone.replace(/(\d{4})\d{3}(\d{3})/, '$1***$2');
    }
});

const isCountdownStart = computed(() => countdown.value !== 0);

const handlePhoneInput = (event) => {
    // 移除所有非數字字符
    const numericValue = event.target.value.replace(/\D/g, '');
    phoneInput.value = numericValue;

    // 驗證是否為台灣的手機號碼（09 開頭且共 10 碼）
    const taiwanPhoneRegex = /^09\d{8}$/;

    if (taiwanPhoneRegex.test(numericValue)) {
        newPhone.value = numericValue;
        isPhoneValid.value = true;
    } else {
        isPhoneValid.value = false;
    }
};

const getPhoneSMS = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (!phoneInput.value || phoneInput.value === '') {
        await showReminder('請輸入手機號碼');
        return;
    }

    if (!isPhoneValid.value) {
        await showReminder('請輸入有效的手機號碼');
        return;
    }

    try {
        const result = await api.sendSMS({
            phone: phoneInput.value
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            startCountdown();
            showReminder('驗證碼已發送');
        }
    } catch (error) {
        await showReminder('該手機號碼已被綁定，請重新輸入');
        console.error('Fetching changePhone API failed:', error);
    }
};

const verifyPhoneHandler = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (!isPhoneValid.value) {
        await showReminder('請輸入有效的手機號碼');
        return;
    }
    if (!verifyCode.value) {
        await showReminder('請輸入驗證碼');
        return;
    }

    try {
        showLoading();
        const result = await api.verifySMS({
            code: verifyCode.value,
            phone: phoneInput.value
        });
        const sussess_msg = 'ok';
        const { status } = result.data.data;

        if (status === sussess_msg) {
            await showReminder('綁定成功').then(async () => {
                const { updateUserInformation } = uStore;
                await updateUserInformation();
            });
        }
    } catch (error) {
        showReminder('驗證碼錯誤，請重新操作');
        console.error('Fetching verifyPhone API failed:', error);
    } finally {
        hideLoading();
    }
};

const validateNumber = (event) => {
    const keyCode = event.keyCode || event.which;
    const keyValue = String.fromCharCode(keyCode);
    if (!/^\d*$/.test(keyValue)) {
        event.preventDefault();
    }
};

const startCountdown = () => {
    if (!countdownTimer.value) {
        countdownStore.startCountdown();
        return;
    }
    if (countdown.value <= 0) {
        countdownStore.resetCountdown();
    }
};

onMounted(async () => {
    nextTick(() => {
        emit('componentLoaded');
    });
});
</script>

<template>
    <div class="account-info-box">
        <div class="flex flex-col gap-2">
            <div class="w-[100%] h-[39px] relative flex flex-row gap-2">
                <InputSideLabel
                    :placeholder="`台灣(+886)`"
                    :hideLabel="true"
                    class="basis-[40%]"
                    :disabled="isBindPhone"
                    style="
                        pointer-events: none;
                        background-color: rgba(239, 239, 239, 0.3);
                        opacity: 0.7;
                    "
                />
                <InputSideLabel
                    v-if="!isBindPhone"
                    :placeholder="`請輸入完整手機號碼 ex:0912345678`"
                    :hideLabel="true"
                    @input="handlePhoneInput"
                    type="tel"
                    pattern="[0-9]*"
                    :maxlength="10"
                    inputmode="numeric"
                    @keypress="validateNumber"
                />
                <InputSideLabel
                    v-else
                    :hideLabel="true"
                    type="tel"
                    pattern="[0-9]*"
                    :maxlength="10"
                    inputmode="numeric"
                    v-model="maskPhoneNumber"
                    disabled
                />
            </div>
            <div v-if="!isBindPhone">
                <div class="w-[100%] h-[39px] flex flex-row gap-2">
                    <InputSideLabel
                        v-model="verifyCode"
                        :placeholder="`請輸入驗證碼`"
                        :hideLabel="true"
                    />
                    <GenericBtn
                        :size="'small'"
                        :color="'newRed'"
                        :text="btnText"
                        :btnFn="getPhoneSMS"
                        :disabled="isCountdownStart"
                        :is-platinum-btn="true"
                    />
                </div>
                <div class="mt-8">
                    <GenericBtn
                        :size="'normal'"
                        :color="'newCoffee'"
                        text="綁定"
                        class="mt-4"
                        :btnFn="verifyPhoneHandler"
                        :is-platinum-btn="true"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.account-info-box {
    width: 100%;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: flex-center;
    flex-direction: column;
    position: relative;
    padding-top: 30px;
    padding-bottom: 10px;

    .info-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        color: #efba31;

        p {
            font-size: 12px;
            margin-top: -4px;
        }
    }

    .info-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
    }

    .info-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        font-size: 12px;
        color: #e4a4a5;
    }
}
</style>
