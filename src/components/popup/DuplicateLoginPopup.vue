<script setup>
import BasePopup from './BasePopup.vue';
import GenericBtn from '../data-entry/buttons/GenericBtn.vue';
import { useRouter } from 'vue-router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const isOpen = defineModel();
const router = useRouter();
const { userLogout } = useUserInfoStore();

const confirmModal = () => {
    userLogout();
    router.push({ path: '/play-now' });
};
</script>

<template>
    <BasePopup
        v-model="isOpen"
        :withCloseUI="false"
        :title="'偵測到重覆登入'"
        @close="confirmModal"
    >
        <template #content>
            <div class="flex flex-col items-center gap-y-6">
                <img
                    class=""
                    src="@/assets/images/play-now/big-alert.png"
                    alt=""
                />
                <p class="text-white font-bold py-4 text-sm text-center">
                    帳號已經被其他裝置登入！因此已將您登出！
                    <br />
                    若這非您本人操作，請聯繫客服！
                </p>
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-10">
                <GenericBtn
                    size="small"
                    color="green"
                    text="確定"
                    :btnFn="confirmModal"
                />
            </div>
        </template>
    </BasePopup>
</template>
