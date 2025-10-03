<script setup>
import { onMounted, reactive, ref, useTemplateRef, watch } from 'vue';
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
import {
    alertSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const { officialProfile } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();
const isConfirm = ref(false);
const newClubInfo = reactive({
    name: '',
    file: null,
    info: '',
    invite_domain: import.meta.env.VITE_OFFICIAL_URL
});
const emit = defineEmits(['closePopup', 'close']);
const isOpen = defineModel();
const selectedImage = ref(null);
const popupTitle = '建立公會';
const inputRef = ref(null);

const handleFileChange = (event) => {
    const file = event.target.files;
    if (file) {
        processFile(file[0]);
        newClubInfo.file = file[0];
    }
};

const processFile = async (file) => {
    const maxSize = 0.5 * 1024 * 1024;
    if (!file.type.startsWith('image/')) return;

    if (file.size > maxSize) {
        await showReminder(`檔案${file.name} 超過 0.5 MB`);
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        if (e.target.result) {
            const imgSrc = e.target.result;
            selectedImage.value = imgSrc;
        }
    };
    reader.readAsDataURL(file);
};

const resetInputValue = () => {
    newClubInfo.name = '';
};

const CheckRequirements = async (newClubName) => {
    setSound(normalBtnSound, isSoundsOpen);
    // check requirements to create a club
    // check if VIP level is above 6
    if (officialProfile.value.vip < 6) {
        await showReminder('VIP等級不足，請繼續加油');
        resetInputValue();
        return;
    }
    // check if the money amount is above 1 million
    if (officialProfile.value.amountPay < constant.createClubMiniumFee) {
        await showReminder('寶幣不足100萬 ');
        resetInputValue();
        return;
    }
    if (/\s/.test(newClubName)) {
        await showReminder('公會名稱不可以出現空白字元');
        resetInputValue();
        return;
    }
    // check input value length
    if (newClubName.length < 2 || newClubName.length > 8) {
        await showReminder('公會名稱需要2~8字元之間');
        resetInputValue();
        return;
    }
    // check if the current club name is exist
    try {
        const payload = {
            club_name: newClubName
        };
        const res = await checkClubNameIsExist(payload);
        const { data } = res.data;
        if (data) {
            await showReminder('公會名稱重複，請選擇其他名稱');
            resetInputValue();
            return;
        } else {
            await showReminder(
                `  <div class="text-center">
                    <p class="text-[#666666]">
                        是否確定建立「${newClubInfo.name}」公會？
                    </p>
                    <p class="text-[#CA3045] text-[14px]">*將會扣除100萬寶幣</p>
                </div>`,
                {
                    showCancel: true
                }
            ).then(async () => {
                try {
                    await handleSubmit();
                    emit('close');
                } catch (err) {
                    console.error(err);
                }
            });
        }
    } catch (err) {
        console.error(err);
        await showReminder('建立公會失敗,請稍後再試');
    }
};

const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('files', newClubInfo.file);
    formData.append('name', newClubInfo.name);
    formData.append('info', newClubInfo.info);
    formData.append('invite_domain', newClubInfo.invite_domain);
    try {
        const res = await createClub(formData);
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
            <div
                class="w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
            >
                <div
                    class="relative w-full flex flex-col justify-center mb-4 items-center gap-y-2"
                >
                    <div class="w-[115px] h-[115px] relative">
                        <img
                            :src="
                                selectedImage ? selectedImage : clubDefaultAvtar
                            "
                            alt="公會頭像圖片"
                            class="relative z-0 w-full h-full rounded-[100px]"
                        />
                        <img
                            :src="userAvatarFrame"
                            alt="公會頭像外框圖片"
                            class="absolute top-0 left-0 z-1"
                        />
                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/gif"
                            id="upload-club-avatar"
                            ref="inputRef"
                            class="hidden"
                            @change="handleFileChange"
                        />
                        <label
                            for="upload-club-avatar"
                            class="absolute bottom-0 right-[5%] w-[20px] cursor-pointer"
                        >
                            <img
                                :src="clubAvtarUploadIcon"
                                alt="公會上傳頭像圖片"
                            />
                        </label>
                    </div>
                    <p class="text-sm text-[#666666]">點擊修改圖片</p>
                </div>
                <div class="relative w-[70%] mx-auto">
                    <input
                        v-model="newClubInfo.name"
                        type="text"
                        class="w-full px-4 py-2 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                        placeholder="請輸入公會名稱"
                        maxlength="8"
                    />
                    <X
                        v-if="newClubInfo.name"
                        class="absolute text-white bg-[#999999] rounded-full right-2 top-1/2 -translate-y-1/2 cursor-pointer w-[20px] h-[20px] p-0.5"
                        @click="newClubInfo.name = ''"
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
                    v-model="newClubInfo.info"
                    type="text"
                    rows="5"
                    cols="40"
                    maxlength="50"
                    class="rounded-lg resize-none club-info-board focus:outline-[#F16327] pr-[20px] text-[#666666]"
                ></textarea>
                <X
                    v-if="newClubInfo.info"
                    class="absolute text-white bg-[#999999] rounded-full right-[8%] top-3 cursor-pointer"
                    @click="newClubInfo.info = ''"
                />
            </div>
            <div class="flex flex-row my-4 justify-center gap-x-5">
                <ClubButton
                    type="confirm"
                    text="確認"
                    size="sm"
                    @click="CheckRequirements(newClubInfo.name)"
                />
            </div>

            <!-- <template v-else>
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
            </template> -->
        </template>
    </BasePopup>
</template>
