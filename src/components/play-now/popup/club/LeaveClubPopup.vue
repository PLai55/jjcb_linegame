<script setup>
import BasePopup from '../BasePopup.vue';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { ref } from 'vue';
import { X } from 'lucide-vue-next';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { leaveClub } from '@/api/club';
import constant from '@/utils/constant';

const props = defineProps({
    currentClubInfo: {
        type: String,
        required: true
    }
});
const emit = defineEmits(['closePopup']);
const closePopup = () => {
    isOpen.value = false;
    emit('closePopup');
};
const { showReminder } = useReminderPopup();
const isOpen = defineModel();
const inputValue = ref('');
const verificationWords = '退出公會';
const currentStep = ref(1);

const handleLeaveClub = async () => {
    if (!inputValue.value) {
        showReminder('請輸入「退出公會」!');
        return;
    } else if (inputValue.value !== verificationWords) {
        showReminder('輸入錯誤，請重新輸入!');
        return;
    } else {
        try {
            const res = await leaveClub();
            const { code } = res.data;
            if (code === constant.ResponseCode.Success) {
                currentStep.value = 2;
            }
        } catch (err) {
            console.error(err);
            await showReminder('退出公會失敗，請稍後再試');
        }
    }
};
</script>
<template>
    <BasePopup :title="'溫馨提醒'" v-model="isOpen">
        <template #content>
            <template v-if="currentStep === 1">
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <p class="text-[15px]">是否確定要退出公會？</p>

                    <div class="relative w-[80%] mx-auto">
                        <input
                            v-model="inputValue"
                            type="text"
                            class="w-full px-4 py-1 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                            placeholder="請輸入「退出公會」"
                        />
                        <X
                            v-if="inputValue"
                            class="absolute text-white bg-[#999999] rounded-full right-2 top-1/2 -translate-y-1/2 cursor-pointer w-[20px] h-[20px] p-0.5"
                            @click="inputValue = ''"
                        />
                    </div>
                </div>
                <div class="flex flex-row my-4 justify-center gap-x-5">
                    <ClubButton
                        type="delete"
                        text="取消"
                        size="sm"
                        @click="isOpen = false"
                    />
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="handleLeaveClub"
                    />
                </div>
            </template>
            <template v-else>
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <p class="text-[15px]">
                        您已成功退出「{{ currentClubInfo }}」公會
                    </p>
                </div>
                <div class="flex flex-row my-4 justify-center gap-x-5">
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="closePopup"
                    />
                </div>
            </template>
        </template>
    </BasePopup>
</template>
