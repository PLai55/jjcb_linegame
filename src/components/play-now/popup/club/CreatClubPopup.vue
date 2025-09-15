<script setup>
import { onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { createClub } from '@/api/club';
import { checkClubNameIsExist } from '@/api/club';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import clubDefaultAvtar from '@/assets/images/play-now/club/club-defult-avatar-image.webp';
import clubAvtarUploadIcon from '@/assets/images/play-now/club/club-avatar-upload-image.webp';
import constant from '@/utils/constant';
import BasePopup from '../BasePopup.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';

const clubAvatar = ref(null);
const newClubInfo = ref('');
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
    <BasePopup :title="popupTitle" v-model="isOpen" :with-close-UI="true">
        <template #content>
            <template v-if="currentStep === 1">
                <div
                    class="w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
                >
                    <div
                        class="relative w-full flex flex-col justify-center mb-4 items-center gap-y-2"
                    >
                        <div class="w-[32%] relative">
                            <img
                                :src="
                                    clubAvatar ? clubAvatar : clubDefaultAvtar
                                "
                                alt="公會頭像圖片"
                                class="relative z-0 w-[100%]"
                            />
                            <img
                                :src="userAvatarFrame"
                                alt="公會頭像外框圖片"
                                class="absolute top-0 left-0 z-1"
                            />
                            <img
                                :src="clubAvtarUploadIcon"
                                alt="公會上傳頭像圖片"
                                class="absolute bottom-0 right-[5%] w-[20px] cursor-pointer"
                            />
                        </div>
                        <p class="text-sm text-[#666666]">點擊修改圖片</p>
                    </div>
                    <div class="relative w-[70%] mx-auto">
                        <input
                            v-model="inputValue"
                            type="text"
                            class="w-full px-4 py-2 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                            placeholder="請輸入公會名稱"
                            maxlength="8"
                        />
                        <X
                            v-if="inputValue"
                            class="absolute text-white bg-[#999999] rounded-full right-2 top-1/2 -translate-y-1/2 cursor-pointer w-[20px] h-[20px] p-0.5"
                            @click="inputValue = ''"
                        />
                    </div>
                    <p class="text-[#666666] text-sm">
                        2~8字元，不可與其他公會名稱重複
                        <br />
                        請謹慎取名，日後不可隨意更改
                    </p>
                </div>
                <div class="w-full relative px-[5%] mt-4">
                    <textarea
                        placeholder="可輸入公會簡介，最多50個字元"
                        v-model="newClubInfo"
                        type="text"
                        rows="5"
                        cols="40"
                        maxlength="50"
                        class="rounded-lg resize-none club-info-board focus:outline-[#F16327] pr-[20px]"
                    ></textarea>
                    <X
                        v-if="newClubInfo"
                        class="absolute text-white bg-[#999999] rounded-full right-[8%] top-3 cursor-pointer"
                        @click="newClubInfo = ''"
                    />
                </div>
                <div class="flex flex-row my-4 justify-center gap-x-5">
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
