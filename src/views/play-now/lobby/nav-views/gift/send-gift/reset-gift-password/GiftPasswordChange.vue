<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { ref, watch, defineAsyncComponent } from 'vue';
import { resetGiftPassword } from '@/api/member/gift/password/resetGiftPassword';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const token = authStore.token;

const emit = defineEmits(['openPopupMidair']);
const password = defineModel('password');
const newPassword = defineModel('newPassword');
const newPasswordConfirm = defineModel('newPasswordConfirm');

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
    if (passwordError.value) {
        return;
    }

    console.log(
        'confirm, password:',
        password.value,
        'newPassword:',
        newPassword.value,
        'newPasswordConfirm:',
        newPasswordConfirm.value
    );

    try {
        const response = await resetGiftPassword(
            password.value,
            newPassword.value,
            newPasswordConfirm.value,
            token
        );
        console.log('resetGiftPassword Response: ', response);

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
        console.error('Fetching API Error:', error);
    }
};
</script>
<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px] flex flex-col gap-1"
    >
        <div class="element">
            <div>原贈禮密碼：</div>
            <input
                type="password"
                v-model="password"
                placeholder="請輸入原贈禮密碼"
            />
        </div>
        <div class="element">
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
            class="mt-2"
            color="green"
            size="mini"
            text="確定"
            :btn-fn="confirm"
            :disabled="!!passwordError"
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
