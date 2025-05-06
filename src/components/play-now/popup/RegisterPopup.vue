<script setup>
import RegisterBtn from '@/components/data-entry/buttons/GenericBtn.vue';

import { X } from 'lucide-vue-next';
import { defineProps, defineEmits } from 'vue';
import { ref } from 'vue';
const props = defineProps({
    visible: Boolean
});
const emit = defineEmits(['close']);

const username = ref('');
const password = ref('');
const confirmPassword = ref('');
const phone = ref('');
// 錯誤訊息顯示
const usernameError = ref('');
const passwordError = ref('');
const confirmPasswordError = ref('');
const phoneError = ref('');

const RegisterForm = () => {
    const usernamePattern = /^[A-Za-z0-9]{4,16}$/;

    const passwordPattern = /^[A-Za-z0-9]{4,16}$/;

    const phonePattern = /^[0-9]{10}$/;
    usernameError.value = '';
    passwordError.value = '';
    confirmPasswordError.value = '';
    phoneError.value = '';

    let isValid = true;

    if (username.value === '') {
        usernameError.value = '帳號不得為空';
    } else if (!usernamePattern.test(username.value)) {
        usernameError.value = '帳號必須是4~16位英文或數字';
        isValid = false;
    }
    if (!password.value) {
        passwordError.value = '密碼不得為空';
        isValid = false;
    } else if (!passwordPattern.test(password.value)) {
        passwordError.value = '密碼必須是4~16位英文或數字';
        isValid = false;
    }

    if (!confirmPassword.value) {
        confirmPasswordError.value = '請再次輸入密碼';
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        confirmPasswordError.value = '密碼和確認密碼不同';
        isValid = false;
    }

    if (!phone.value) {
        phoneError.value = '手機號碼不得為空';
        isValid = false;
    } else if (!phonePattern.test(phone.value)) {
        phoneError.value = '手機號碼必須是10位數字';
        isValid = false;
    }
    if (isValid) {
        const formData = {
            username: username.value,
            password: password.value,
            phone: phone.value
        };

        console.log('formData', formData);
    }

    return isValid;
};
</script>
<template>
    <Transition name="fade-up">
        <div
            v-if="visible"
            class="fixed bottom-[5%] z-[55] bg-[#F8F8F8] w-[80%] px-6 py-4 rounded-[50px] border-2 border-[#482712]"
        >
            <form>
                <button class="flex justify-end w-full" @click="emit('close')">
                    <X :stroke-width="4" class="w-6 h-6 text-[#7f3f02]" />
                </button>
                <div class="mb-[6px]">
                    <label class="w-full block" for="username">帳號</label>
                    <input
                        v-model="username"
                        type="text"
                        id="username"
                        name="username"
                        placeholder="請輸入帳號,4~16位英文&數字"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                </div>
                <span v-if="usernameError" class="error-text">
                    {{ usernameError }}
                </span>
                <div class="mb-[6px]">
                    <label class="w-full block" for="password">密碼</label>
                    <input
                        v-model="password"
                        type="text"
                        id="password"
                        name="password"
                        placeholder="請輸入密碼,4~16位英文&數字"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                </div>
                <span v-if="passwordError" class="error-text">
                    {{ passwordError }}
                </span>
                <div class="mb-[6px]">
                    <label class="w-full block" for="confirmPassword">
                        確認密碼
                    </label>
                    <input
                        v-model="confirmPassword"
                        type="text"
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="請再次輸入密碼"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                </div>
                <span v-if="confirmPasswordError" class="error-text">
                    {{ confirmPasswordError }}
                </span>
                <div class="mb-[20px]">
                    <label class="w-full block" for="phone">手機號碼</label>
                    <input
                        v-model="phone"
                        type="tel"
                        id="phone"
                        name="phone"
                        pattern="[0-9]{10}"
                        placeholder="請輸入手機號碼"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                    <span v-if="phoneError" class="error-text">
                        {{ phoneError }}
                    </span>
                </div>

                <RegisterBtn
                    :size="'fullwidth'"
                    :color="'lineGreen'"
                    :text="'註冊並登入'"
                    @click="RegisterForm"
                    :btnFn="() => {}"
                />
            </form>
        </div>
    </Transition>
</template>
<style>
/* vue內建動畫 */
.fade-up-enter-active,
.fade-up-leave-active {
    transition: all 0.3s ease;
}
.fade-up-enter-from,
.fade-up-leave-to {
    opacity: 0;
    transform: translateY(30px);
}
.fade-up-enter-to,
.fade-up-leave-from {
    opacity: 1;
    transform: translateY(0);
}
.error-text {
    color: red;
}
</style>
