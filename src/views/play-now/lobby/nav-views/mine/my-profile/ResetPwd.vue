<script setup>
import { ref, watch } from 'vue';
import InputSideLabel from '@/components/data-entry/InputSideLabel';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { changePassword } from '@/api/auth/changePassword';
import { verifyPassword } from '@/api/auth/verifyPassword';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const oldPassword = ref('');
const newPassword = ref('');

const oldIsVerified = ref(false);
const secret = ref('');

watch(oldPassword, (newValue) => {
    console.log('oldPassword:', newValue);
});

watch(newPassword, (newValue) => {
    console.log('newPassword:', newValue);
});

const verifyOldPassword = async () => {
    // console.log('驗證舊密碼:', oldPassword.value);

    try {
        const token = authStore.token;
        const response = await verifyPassword(token, oldPassword.value);

        if (response.status === 'ok') {
            // console.log('verifyPassword API Response:', response);

            secret.value = response.data.secret;
            oldIsVerified.value = true;
        }

        if (response.status === 'alert' && response.msgCode === 1001) {
            // console.log(response.msg);

            alert('密碼驗證錯誤，請重新輸入');

            // 清空暫存資料
            oldPassword.value = '';
            oldIsVerified.value = false;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const submitNewPassword = async () => {
    // console.log('提交新密碼:', newPassword.value);

    try {
        const token = authStore.token;
        const response = await changePassword(
            token,
            newPassword.value,
            secret.value
        );

        if (response.status === 'ok') {
            // console.log('changePassword API Response:', response);

            alert('密碼修改成功');

            // 清空暫存資料
            oldPassword.value = '';
            newPassword.value = '';
            secret.value = '';
            oldIsVerified.value = false;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};
</script>

<template>
    <div class="w-full h-auto">
        <div>
            <InputSideLabel
                type="password"
                label="舊密碼"
                v-model="oldPassword"
            />
        </div>

        <GenericBtn
            :size="`medium`"
            :text="`驗證密碼`"
            :color="`yellow`"
            :btnFn="verifyOldPassword"
            class="mt-[28px]"
        />

        <div class="mt-[36px]">
            <InputSideLabel
                type="password"
                label="新密碼"
                v-model="newPassword"
            />
        </div>

        <GenericBtn
            :size="`medium`"
            :text="`提交新密碼`"
            :color="`yellow`"
            :btnFn="submitNewPassword"
            class="mt-[28px]"
            :disabled="!oldIsVerified"
        />
    </div>
</template>
