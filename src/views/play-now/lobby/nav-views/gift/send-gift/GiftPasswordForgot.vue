<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
const emit = defineEmits(['openPopupMidair']);
const verificationCode = defineModel('verificationCode');
const sendVerificationCode = () => {
    console.log('send verification code');
};
const confirm = () => {
    console.log('confirm');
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
                text="發送驗證碼"
                :btn-fn="sendVerificationCode"
            />
        </div>
        <GenericBtn
            class="mt-10"
            color="green"
            size="mini"
            text="確定"
            :btn-fn="confirm"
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
