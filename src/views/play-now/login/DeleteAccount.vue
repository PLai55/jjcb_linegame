<script setup>
import { ref, vModelCheckbox } from 'vue';
import { useRouter } from 'vue-router';
import AuthForm from '@/components/combo/AuthForm';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { login } from '@/api/auth/login';
import { useAuthStore } from '@/stores/useAuthStore';
import { BGMPlay } from '@/utils/bgmManager';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const userInfoStore = useUserInfoStore();
const authStore = useAuthStore();
const router = useRouter();
const agree = defineModel('agree');
const account = defineModel('account');
const phoneRegion = defineModel('phoneRegion');
const phoneNumber = defineModel('phoneNumber');

const submit = () => {
    console.log('submit', phoneRegion, phoneNumber, account, agree);
};
</script>

<template>
    <div
        class="w-full h-fit mt-[120px] mb-[24px] px-[40px] flex flex-col justify-center gap-[24px]"
    >
        <div class="text-[#fff] text-[18px] font-bold h-5">放棄帳號</div>
        <p class="text-[#fff] text-[14px] h-fit w-full m-auto text-left">
            親愛的玩家您好:
            <br />
            您目前正在申請放棄/註銷帳號,為保護帳號及財產安全,在確認下一步前,請務必詳細閱讀以下說明:
            <br />
            1.
            申請註冊帳號視為與本公司終止契約,該帳號所有會員服務,虛擬遊戲幣或其它虚擬商品道也將一同放棄,放棄過後任何慵況下均無法恢復,請務必再次確認!一旦完成放棄,您應自行負責最終結果,不得向本公司或原儲值平台要求退費或請求損軎賠償.
            <br />
            2. 可擇一填寫綁定之手機號碼或遊戲帳號.
        </p>
        <div class="text-left flex gap-3">
            <input type="checkbox" v-model="agree" id="agreed" />
            <label for="agreed" class="text-[#fff] text-[14px]">
                我已閱讀完畢並同意遵守
            </label>
        </div>

        <div class="flex flex-row gap-2">
            <input
                type="text"
                placeholder="台灣(+886)"
                v-model="phoneRegion"
                class="basis-[120px]"
            />
            <input
                type="text"
                placeholder="請輸入手機號碼"
                v-model="phoneNumber"
                class="flex-1"
            />
        </div>

        <div class="flex flex-row gap-2">
            <input
                type="text"
                placeholder="請輸入帳號"
                v-model="account"
                class="flex-1"
            />
            <GenericBtn
                :size="'small'"
                :color="'green'"
                :text="'送出'"
                :btnFn="submit"
                class=""
            />
        </div>
    </div>
</template>

<style scoped>
input[type='checkbox'] {
    appearance: none;
    background-color: transparent;
    border-radius: 2px;
    border: 2px solid #fff;
    width: 18px;
    height: 18px;
}
input[type='checkbox'] {
    appearance: none;
    position: relative;
    width: 18px;
    height: 18px;
}
input[type='checkbox']:checked::before {
    content: '✔';
    color: #fff;
    font-size: 13px;
    text-align: center;
    line-height: 13px;
    width: 100%;
    height: 100%;
    background-color: #80496a;
    border-radius: 2px;
    border: 2px solid #80496a;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
}

input[type='text'] {
    background-color: #522b33;
    border-radius: 5px;
    padding: 10px 20px;
    color: #fff;
    width: 100%;
    outline: 1px solid #80496a;
    text-align: center;
    &::placeholder {
        color: #a87286;
    }
}
</style>
