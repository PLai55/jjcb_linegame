<script setup>
import { defineAsyncComponent, onMounted } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
const emit = defineEmits(['openPopupMidair']);
const password = defineModel('password');
const passwordConfirm = defineModel('passwordConfirm');
const verificationCode = defineModel('verificationCode');

const props = defineProps({
    accountCanSendGift: {
        type: Boolean,
        required: true
    }
});

const sendVerificationCode = () => {
    console.log('send verification code');
};
const confirm = () => {
    console.log('confirm');
    emit(
        'openPopupMidair',
        null,
        defineAsyncComponent(() => import('./GiftPwdSuccess.vue'))
    );
};

onMounted(() => {
    // 確認是否有贈禮資格，沒有的話，禁止設置贈禮密碼(input, btn disabled)
    console.log(
        '此帳號是否可以贈禮? accountCanSendGift: ',
        props.accountCanSendGift
    );
});
</script>
<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px] flex flex-col gap-1"
    >
        <div class="element">
            <div>設定贈禮密碼：</div>
            <input
                v-model="password"
                placeholder="請輸入英文或數字4~8碼"
                :disabled="!props.accountCanSendGift"
            />
        </div>
        <div class="element">
            <div>再次確認密碼：</div>
            <input
                v-model="passwordConfirm"
                placeholder="請再次輸入密碼"
                :disabled="!props.accountCanSendGift"
            />
        </div>
        <div class="element">
            <div>請輸入驗證碼：</div>
            <input
                v-model="verificationCode"
                placeholder="請輸入驗證碼"
                :disabled="!props.accountCanSendGift"
            />
        </div>
        <div class="flex px-2 justify-end">
            <GenericBtn
                color="purple"
                size="mini"
                text="發送驗證碼"
                :btn-fn="sendVerificationCode"
                :disabled="!props.accountCanSendGift"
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
            color="green"
            size="mini"
            text="確定"
            :btn-fn="confirm"
            :disabled="!props.accountCanSendGift"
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
