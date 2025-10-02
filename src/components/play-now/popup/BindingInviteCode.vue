<script setup>
import BasePopup from './BasePopup.vue';
import { ref } from 'vue';
import { X } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { invite } from '@/api/event';
import constant from '@/utils/constant';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { onBeforeUnmount } from 'vue';

const isopen = defineModel();
const { showReminder } = useReminderPopup();
const emits = defineEmits(['boundInviteCode']);
const inviteCode = ref(null);
const isBindingSuccess = ref(false);
const handleSetInviteCode = async () => {
    const payload = {
        invite_code: inviteCode.value
    };
    try {
        const res = await invite(payload);
        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('邀請碼綁定成功!');
            isBindingSuccess.value = true;
            isopen.value = false;
        }
    } catch (error) {
        console.error(error);
    }
};

onBeforeUnmount(() => {
    if (isBindingSuccess.value) emits('boundInviteCode');
});
</script>
<template>
    <BasePopup :title="'綁定邀請碼'" v-model="isopen">
        <template #content>
            <div
                class="flex flex-col gap-y-4 mt-3 pb-3 px-4 justify-around items-center mx-auto relative"
            >
                <div class="relative">
                    <input
                        type="text"
                        class="w-full px-3 py-1 pr-7 placeholder:text-center rounded-lg border border-[#8C533A] outline-[#F16327]"
                        v-model="inviteCode"
                        placeholder="請輸入邀請碼"
                    />

                    <X
                        v-if="inviteCode"
                        :size="20"
                        class="absolute right-[3%] text-white bg-[#999999] rounded-full cursor-pointer top-1/2 -translate-y-1/2"
                        :stroke-width="4"
                        @click="inviteCode = ''"
                    />
                </div>
                <div>
                    <p class="text-[#666666] text-sm">
                        推薦邀請碼綁定後無法更改
                    </p>
                </div>
                <div class="mx-auto">
                    <ClubButton
                        :type="inviteCode ? 'confirm' : 'disabled'"
                        text="確定"
                        class="w-28"
                        :disabled="!inviteCode"
                        @click="handleSetInviteCode"
                    />
                </div>
            </div>
        </template>
    </BasePopup>
</template>
