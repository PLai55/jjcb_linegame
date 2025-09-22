<script setup>
import BasePopup from '../BasePopup.vue';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { ref, computed } from 'vue';
import { X } from 'lucide-vue-next';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { leaveClub, clubDisband } from '@/api/club';
import constant from '@/utils/constant';
import {
    closeSound,
    isSoundsOpen,
    setSound,
    normalBtnSound
} from '@/utils/soundsManager';

const props = defineProps({
    currentClubInfo: {
        type: String,
        required: true
    },
    action: {
        type: String,
        required: true
    }
});
const emit = defineEmits(['closePopup', 'close']);
const closePopup = () => {
    isOpen.value = false;
    emit('closePopup');
    emit('close');
};
const currentStep = ref(1);
const { showReminder } = useReminderPopup();
const isOpen = defineModel();
const inputValue = ref('');
const action = ref(props.action);
const verificationWords = computed(() =>
    props.action === 'leave' ? '退出公會' : '解散公會'
);

const handleClosePopup = () => {
    setSound(closeSound, isSoundsOpen);
    isOpen.value = false;
};

const handleAction = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    const currentActonAPIMap = {
        leave: leaveClub,
        disband: clubDisband
    };
    try {
        const res = await currentActonAPIMap[props.action]();
        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            currentStep.value = 3;
        }
    } catch (err) {
        console.error(err);
        await showReminder(`${verificationWords.value}失敗，請稍後再試`);
    }
};

const goNext = () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (!inputValue.value) {
        showReminder(`請輸入「${verificationWords.value}」`);
        inputValue.value = '';
        return;
    } else if (inputValue.value !== verificationWords.value) {
        showReminder('輸入錯誤，請確認輸入文字');
        inputValue.value = '';
        return;
    } else {
        currentStep.value = 2;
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
                    <p class="text-[15px]">
                        是否確定要{{
                            action === 'leave' ? '退出' : '解散'
                        }}公會？
                    </p>

                    <div class="relative w-[80%] mx-auto">
                        <input
                            v-model="inputValue"
                            type="text"
                            class="w-full px-4 py-1 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                            :placeholder="`請輸入「${verificationWords}」`"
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
                        @click="handleClosePopup"
                    />
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="goNext"
                    />
                </div>
            </template>
            <template v-else-if="currentStep === 2">
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <div v-if="action === 'disband'">
                        <p class="text-[15px]">
                            是否將「{{ currentClubInfo }}」公會解散?
                        </p>
                        <p class="text-[14px] text-[#CA3045]">
                            *公會金庫餘額將消失，相關紀錄也將清除
                        </p>
                    </div>
                    <div v-else>
                        <p class="text-[15px]">
                            是否離開「{{ currentClubInfo }}」公會?
                        </p>
                    </div>
                </div>
                <div class="flex flex-row my-4 justify-center gap-x-5">
                    <ClubButton
                        type="delete"
                        text="取消"
                        size="sm"
                        @click="handleClosePopup"
                    />
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="handleAction"
                    />
                </div>
            </template>
            <template v-else-if="currentStep === 3">
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <p class="text-[15px]">
                        您已成功{{ action === 'leave' ? '退出' : '解散' }}「{{
                            currentClubInfo
                        }}」公會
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
