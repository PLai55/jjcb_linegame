<script setup>
import { ref, watch, defineAsyncComponent } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { sendVerifyCode } from '@/api/member/gift/password/sendVerifyCode';
import { setGiftPassword } from '@/api/member/gift/password/setGiftPassword';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const token = authStore.token;

const emit = defineEmits(['openPopupMidair']);

// 忘記密碼的重設條件：金鑰/簡訊驗證碼/新密碼/新密碼確認
const resetPwdKey = ref('');
const verificationCode = defineModel('verificationCode', {
    default: ''
});
const newPassword = defineModel('newPassword', {
    default: ''
});
const newPasswordConfirm = defineModel('newPasswordConfirm', {
    default: ''
});

// 發送驗證碼的倒數
const countdownTimer = ref(null);
const countdown = ref(0);
const btnText = ref('發送驗證碼');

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

const sendVerificationCode = async () => {
    try {
        const response = await sendVerifyCode(token);
        console.log('sendVerifyCode API Response: ', response);
        startCountdown();
        if (response.status === 'ok') {
            if (response.data) {
                console.log('驗證碼已發送');
                resetPwdKey.value = response.data.secret;
                console.log(
                    '設置贈禮密碼的金鑰 resetPwdKey: ',
                    resetPwdKey.value
                );
            }
        } else {
            alert(response.msg);
        }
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
    console.log('confirm');
    console.log('verificationCode: ', verificationCode.value);
    console.log('newPassword: ', newPassword.value);
    console.log('newPasswordConfirm: ', newPasswordConfirm.value);

    try {
        const response = await setGiftPassword(
            resetPwdKey.value,
            verificationCode.value,
            newPassword.value,
            newPasswordConfirm.value,
            token
        );
        console.log('setGiftPassword API Response: ', response);

        if (response.status === 'ok') {
            emit(
                'openPopupMidair',
                null,
                defineAsyncComponent(() => import('../GiftPwdSuccess.vue')),
                {
                    msg: '贈禮密碼已完成'
                }
            );
        } else {
            emit(
                'openPopupMidair',
                null,
                defineAsyncComponent(() => import('../GiftPwdFail.vue')),
                {
                    errorMsg: response.msg
                }
            );
        }

        if (response.status === 'alert') {
            emit(
                'openPopupMidair',
                null,
                defineAsyncComponent(() => import('../GiftPwdFail.vue')),
                {
                    errorMsg: response.msg
                }
            );
        }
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
