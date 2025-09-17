<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { X } from 'lucide-vue-next';
import { ref, defineProps, defineEmits } from 'vue';
import { login, register } from '@/api/account';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import router from '@/router';

const props = defineProps({
    visible: Boolean
});
const emit = defineEmits(['close', 'register']);

// 表單資料
const username = ref('');
const password = ref('');
const confirmPassword = ref('');
const invitationCode = ref('');

// 錯誤訊息
const usernameError = ref('');
const passwordError = ref('');
const confirmPasswordError = ref('');
const invitationCodeError = ref('');

const RegisterForm = async (mode) => {
    // 清空錯誤訊息
    usernameError.value = '';
    passwordError.value = '';
    confirmPasswordError.value = '';
    invitationCodeError.value = '';

    const usernamePattern = /^[A-Za-z0-9]{4,16}$/;
    const passwordPattern = /^[A-Za-z0-9]{4,16}$/;

    let isValid = true;

    if (!username.value) {
        usernameError.value = '帳號不得為空';
        isValid = false;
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

    if (mode === 'register' && !invitationCode.value) {
        invitationCodeError.value = '邀請碼不得為空';
        isValid = false;
    }

    // if (isValid) {
    //     const formData = {
    //         username: username.value,
    //         password: password.value,
    //         club_code: invitationCode.value
    //     };
    //     emit('register', formData); // 將表單資料傳給父組件
    // }

    // 共用的 UTM 參數
    const getUtmParams = () => ({
        utm_source: sessionStorage.getItem('utm_source'),
        utm_medium: sessionStorage.getItem('utm_medium'),
        utm_campaign: sessionStorage.getItem('utm_campaign'),
        utm_term: sessionStorage.getItem('utm_term'),
        utm_content: sessionStorage.getItem('utm_content'),
        utm_id: sessionStorage.getItem('utm_id')
    });

    const uStore = useUserInfoStore();

    try {
        if (isValid) {
            const utmParams = getUtmParams();
            const payload = {
                ...utmParams,
                device_id: '',
                account: username.value,
                password: window.btoa(password.value),
                club_code: invitationCode.value
            };

            if (mode === 'login') {
                const res = await login(payload);
                emit('close');
                uStore.setOfficialProfile(res.data.data);
                uStore.isLoggin = true;
                router.push('/play-now/lobby');
                return;
            } else if (mode === 'register') {
                const res = await register(payload);
                emit('close');
                return;
            }
        }
    } catch (error) {
        const code = error.response.data.code;
        if (code === 88) {
            invitationCodeError.value = '未知錯誤，請稍後再嘗試';
        }
        emit('close');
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
            <form @submit.prevent="RegisterForm">
                <button
                    type="button"
                    class="flex justify-end w-full"
                    @click="emit('close')"
                >
                    <X :stroke-width="4" class="w-6 h-6 text-[#7f3f02]" />
                </button>

                <div class="mb-[6px]">
                    <label class="w-full block" for="username">帳號</label>
                    <input
                        v-model="username"
                        type="text"
                        id="username"
                        placeholder="請輸入帳號,4~16位英文&數字"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                    <span v-if="usernameError" class="error-text">
                        {{ usernameError }}
                    </span>
                </div>

                <div class="mb-[6px]">
                    <label class="w-full block" for="password">密碼</label>
                    <input
                        v-model="password"
                        type="password"
                        id="password"
                        placeholder="請輸入密碼,4~16位英文&數字"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                    <span v-if="passwordError" class="error-text">
                        {{ passwordError }}
                    </span>
                </div>

                <div class="mb-[6px]">
                    <label class="w-full block" for="confirmPassword">
                        確認密碼
                    </label>
                    <input
                        v-model="confirmPassword"
                        type="password"
                        id="confirmPassword"
                        placeholder="請再次輸入密碼"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                    <span v-if="confirmPasswordError" class="error-text">
                        {{ confirmPasswordError }}
                    </span>
                </div>

                <div class="mb-[6px]">
                    <label class="w-full block" for="invitationCode">
                        公會邀請碼
                    </label>
                    <input
                        v-model="invitationCode"
                        type="invitationCode"
                        id="invitationCode"
                        placeholder="請輸入公會邀請碼"
                        class="h-[50px] border-2 border-[#482712] w-full rounded-[6px]"
                    />
                    <span v-if="invitationCodeError" class="error-text">
                        {{ invitationCodeError }}
                    </span>
                </div>

                <GenericBtn
                    :size="'fullwidth'"
                    :color="'lineGreen'"
                    :text="'註冊'"
                    :btnFn="() => RegisterForm('register')"
                />
                <GenericBtn
                    :size="'fullwidth'"
                    :color="'lineGreen'"
                    :text="'登入'"
                    :btnFn="() => RegisterForm('login')"
                />
            </form>
        </div>
    </Transition>
</template>

<style scoped>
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
