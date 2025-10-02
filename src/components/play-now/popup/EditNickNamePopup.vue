<script setup>
import { onBeforeUnmount, ref } from 'vue';
import { X } from 'lucide-vue-next';
import BasePopup from './BasePopup.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { modify } from '@/api/member';
import constant from '@/utils/constant';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { validateNickName } from '@/utils/common';
import { useReminderPopup } from '@/composables/useReminderPopup';

const uStore = useUserInfoStore();
const emit = defineEmits(['modifiedNickname']);
const { showReminder } = useReminderPopup();

const isOpen = defineModel();
const newNickName = ref('');
const edited = ref(false);
async function isValidNickName(nickname) {
    if (nickname === uStore.officialProfile.nickName) {
        await showReminder('請確認輸入暱稱與原暱稱不同');
        return false;
    }

    if (!validateNickName(nickname)) {
        await showReminder('請確認輸入暱稱為 2-6 個中文字、2-12 的英數字組合');
        return false;
    }

    return true;
}
async function modifyNickName() {
    const isVaild = await isValidNickName(newNickName.value);
    if (!isVaild) {
        return;
    }
    try {
        const result = await modify({ new_nickname: newNickName.value });

        const { code } = result.data;

        if (code === constant.ResponseCode.Success) {
            await showReminder('暱稱修改成功！').then(async () => {
                await uStore.updateUserInformation();
                uStore.officialProfile.modifyCount++;
                edited.value = true;
                isOpen.value = false;
            });
        }
    } catch (err) {
        console.error(err);

        if (constant.ErrorCodeMessage[err.response.data.code]) {
            showReminder(constant.ErrorCodeMessage[err.response.data.code]);
        }
        // if (
        //     err.response.data.code === constant.ResponseCode.ErrorCodeErrorJWT
        // ) {
        //     await showReminder('請確認您的網路連線是否正常，請重新操作');
        //     return;
        // }
    }
}
onBeforeUnmount(() => {
    if (edited.value) emit('modifiedNickname');
});
</script>

<template>
    <BasePopup
        v-model="isOpen"
        :withCloseUI="false"
        :title="'修改暱稱'"
        @close="isOpen = false"
    >
        <template #content>
            <div class="flex flex-col items-center">
                <div class="relative flex items-center border-[#8C533A]">
                    <input
                        type="text"
                        v-model.trim="newNickName"
                        class="py-1 px-3 text-center w-full rounded-[8px] border-[#8C533A] border-[1px] focus:outline-[#F16327]"
                        minlength="2"
                        maxlength="12"
                        placeholder="請輸入新暱稱"
                    />
                    <X
                        :size="22"
                        class="absolute right-2 text-white bg-[#999999] p-1 rounded-full cursor-pointer"
                        @click="newNickName = ''"
                    />
                </div>
                <p class="font-semibold py-3 text-center text-[#666666]">
                    暱稱可免費修改一次
                    <br />
                    限2~6字中文、或2~12位英數字
                </p>
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-4 mb-2">
                <GenericBtn
                    size="small"
                    :color="'newLightGreen'"
                    :is-border-exist="true"
                    text="確定"
                    @click="modifyNickName"
                    :btn-fn="() => {}"
                />
            </div>
        </template>
    </BasePopup>
</template>
