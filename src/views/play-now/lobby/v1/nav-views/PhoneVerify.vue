<script setup>
import { ref, onMounted, nextTick, computed } from 'vue';
import { useLoading } from '@/vue-hooks/useLoading';
import InputSideLabel from '@/components/data-entry/InputSideLabel';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { changePhone } from '@/api/member/phone/changePhone';
import { verifyPhone } from '@/api/member/phone/verifyPhone';
import { useAuthStore } from '@/stores/useAuthStore';
import * as api from '@/api/v1/member/member';
import constant from '@/utils/constant';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

const uStore = useUserInfoStore();
const authStore = useAuthStore();
const token = authStore.token;

const countdownTimer = ref(null);

// 傳送綁定的資料
const newPhone = ref('');
const verifyCode = ref('');
const secret = ref('');

// 手機號碼輸入
const phoneInput = ref('');
const isPhoneValid = ref(false);

const countdown = ref(0);
const btnText = ref('發送驗證碼');

const isBindPhone = computed(() => {
    const { officialProfile } = storeToRefs(uStore);

    return (
        officialProfile.value.phone !== '' && officialProfile.value.vip !== 0
    );
});

const handlePhoneInput = (event) => {
    // 移除所有非數字字符
    const numericValue = event.target.value.replace(/\D/g, '');
    phoneInput.value = numericValue;

    // 清除倒數計時器
    if (!numericValue) {
        clearInterval(countdownTimer.value);
        btnText.value = '發送驗證碼';
        countdown.value = 0;
    }

    // 更新 newPhone
    if (numericValue.length >= 10) {
        // 確保手機號碼長度足夠
        newPhone.value = numericValue;
        isPhoneValid.value = true;
    } else {
        isPhoneValid.value = false;
    }
};

const getPhoneSMS = async () => {
    if (!isPhoneValid.value) {
        alert('請輸入有效的手機號碼');
        return;
    }

    try {
        startCountdown();

        const result = await api.sendSMS({
            phone: phoneInput.value
        });

        console.log(result);
    } catch (error) {
        console.error('Fetching changePhone API failed:', error);
    }
};

const verifyPhoneHandler = async () => {
    if (!newPhone.value || !verifyCode.value) {
        alert('請輸入驗證碼');
        return;
    }

    try {
        const result = await api.verifySMS({
            code: verifyCode.value,
            phone: phoneInput.value
        });
        const sussess_msg = 'ok';
        const { status } = result.data.data;

        if (status === sussess_msg) {
            alert('綁定成功');
            //todo Ian
            //uStore.officialProfile.vip = 1;
            const { updateUserInformation } = uStore;
            await updateUserInformation();
        } else {
            alert('綁定失敗');
        }
    } catch (error) {
        console.error('Fetching verifyPhone API failed:', error);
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
    countdown.value = 60;
    countdownTimer.value = setInterval(() => {
        countdown.value--;
        btnText.value = `重新發送(${countdown.value}s)`;
        if (countdown.value <= 0) {
            clearInterval(countdownTimer.value);
            btnText.value = '發送驗證碼';
        }
    }, 1000);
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
                    :disabled="true"
                    style="
                        pointer-events: none;
                        background-color: rgba(239, 239, 239, 0.3);
                        opacity: 0.7;
                    "
                />
                <InputSideLabel
                    v-if="!isBindPhone"
                    :placeholder="`請輸入手機號碼`"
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
                    v-model="uStore.officialProfile.phone"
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
                        :color="'purple'"
                        :text="btnText"
                        :btnFn="getPhoneSMS"
                        :disabled="!isPhoneValid || countdown > 0"
                    />
                </div>
                <GenericBtn
                    :size="'small'"
                    :color="'green'"
                    text="綁定"
                    class="mt-4"
                    :btnFn="verifyPhoneHandler"
                />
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
    padding-top: 10px;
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
