<script setup>
import { onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { createClub } from '@/api/club';
import { checkClubNameIsExist } from '@/api/club';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import constant from '@/utils/constant';
import BasePopup from '../BasePopup.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';

const isOpen = defineModel();
const { showReminder } = useReminderPopup();
const emit = defineEmits(['closePopup', 'close']);
const inputValue = ref('');
const currentStep = ref(1);
const popupTitle = ref(currentStep.value === 1 ? '建立公會' : '溫馨提醒');

const resetInputValue = () => {
    inputValue.value = '';
};
const { officialProfile } = storeToRefs(useUserInfoStore());

const CheckRequirements = async () => {
    // check input value length
    if (inputValue.value.length < 2 || inputValue.value.length > 8) {
        await showReminder('公會名稱需要2~8字元之間');
        resetInputValue();
        return;
    }
    // check requirements to create a club
    // check if the money amount is above 1 million
    if (officialProfile.value.amountPay < constant.createClubMiniumFee) {
        await showReminder('寶幣不足100萬 ');
        resetInputValue();
        return;
    }
    // check if VIP level is above 6
    if (officialProfile.value.vip < 6) {
        await showReminder('VIP等級不足，請繼續加油');
        resetInputValue();
        return;
    }
    // check if the current club name is exist
    try {
        const payload = {
            club_name: inputValue.value
        };
        const res = await checkClubNameIsExist(payload);
        const { data } = res.data;
        if (data) {
            await showReminder('公會名稱重複，請選擇其他名稱');
            resetInputValue();
            return;
        } else {
            currentStep.value = 2;
        }
    } catch (err) {
        console.error(err);
        await showReminder('建立公會失敗,請稍後再試');
    }
};

const handleSubmit = async () => {
    try {
        const payload = {
            name: inputValue.value,
            invite_domain: import.meta.env.VITE_OFFICIAL_URL
        };
        const res = await createClub(payload);
        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            emit('closePopup');
            emit('close');
            await showReminder('建立公會成功');
        }
    } catch (err) {
        console.error(err);
        await showReminder('建立公會失敗,請稍後再試');
    }
};
</script>
<template>
    <BasePopup :title="popupTitle" v-model="isOpen">
        <template #content>
            <template v-if="currentStep === 1">
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <div class="relative w-[80%] mx-auto">
                        <input
                            v-model="inputValue"
                            type="text"
                            class="w-full px-4 py-1 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                            placeholder="請輸入公會名稱"
                            maxlength="8"
                        />
                        <X
                            v-if="inputValue"
                            class="absolute text-white bg-[#999999] rounded-full right-2 top-1/2 -translate-y-1/2 cursor-pointer w-[20px] h-[20px] p-0.5"
                            @click="inputValue = ''"
                        />
                    </div>
                    <p class="text-[#666666]">
                        2~8字元，不可與其他公會名稱重複
                    </p>
                    <p class="text-[#666666]">請謹慎取名，日後不可隨意更改</p>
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
                        @click="CheckRequirements"
                    />
                </div>
            </template>
            <template v-else>
                <div class="text-center">
                    <p class="text-[#666666] mb-1">
                        是否確定建立「{{ inputValue }}」公會？
                    </p>
                    <p class="text-[#CA3045] text-[14px]">*將會扣除100萬寶幣</p>
                </div>
                <div class="flex flex-row my-4 justify-center gap-x-5">
                    <ClubButton
                        type="delete"
                        text="取消"
                        size="sm"
                        @click="currentStep = 1"
                    />
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="handleSubmit"
                    />
                </div>
            </template>
        </template>
    </BasePopup>
</template>
