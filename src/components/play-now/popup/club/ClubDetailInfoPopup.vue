<script setup>
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import { formatWithCommas } from '@/utils/common';
import { joinClub } from '@/api/club';
import constant from '@/utils/constant';
import { setSound, isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
const props = defineProps({
    clubInfo: {
        type: Object
    },
    hasClub: Boolean
});
const { updateUserInformation } = useUserInfoStore();
const { hasClub } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();
const emit = defineEmits(['refresh', 'close', 'getActivedTab']);
const isOpen = defineModel();

const handleJoinClub = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    try {
        const payload = {
            code: props.clubInfo.code
        };
        const res = await joinClub(payload);
        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            await updateUserInformation();
            if (hasClub.value) {
                await showReminder('已成功加入公會');
                emit('close');
                return;
            }
            await showReminder('已申請加入公會');
            emit('close');
        } else if (code === constant.ResponseCode.ErrorCodeJoinClubFail) {
            await showReminder('申請中，請等候核准');
            emit('close');
        } else if (code === constant.ResponseCode.ErrorCodeLeavedClubRecently) {
            await showReminder('退出公會未滿24小時，需等待冷卻時間結束 ');
        } else if (code === constant.ResponseCode.ErrorCodeUserVIPNotEnough) {
            await showReminder('VIP等級不足，請繼續加油');
        }
    } catch (err) {
        console.error(err);
        await showReminder('申請失敗,請稍後再試');
    }
};
</script>
<template>
    <BasePopup v-model="isOpen" @close="isOpen = false" :title="null">
        <template #content>
            <div class="w-full px-6">
                <div class="popup-header flex items-center gap-x-2">
                    <div class="relative w-[90px]">
                        <img
                            :src="clubInfo.image"
                            alt="公會頭像圖片"
                            class="w-[70px] h-[70px] rounded-full"
                        />
                        <img
                            :src="userAvatarFrame"
                            alt="公會圖片外框"
                            class="w-[80px] h-[70px] rounded-full absolute top-0 left-0 z-1"
                        />
                    </div>
                    <div class="w-full flex flex-col font-extrabold">
                        <div class="text-left">
                            <span class="text-[#333333] text-sm font-bold">
                                {{ clubInfo.name }}
                            </span>
                        </div>
                        <div class="my-0.5">
                            <p
                                class="text-start text-[#CA3045] text-sm font-bold"
                            >
                                等級: {{ clubInfo.level }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="popup-content flex flex-col gap-y-4 my-4">
                    <div class="club-intro club-info-board bg-white w-full">
                        <p
                            class="w-full text-left font-semibold break-words flex-1 text-[#666666] text-[15px]"
                        >
                            {{
                                clubInfo.info
                                    ? clubInfo.info
                                    : '這個人很懶，甚麼都沒留下!'
                            }}
                        </p>
                    </div>
                    <div class="club-info-board bg-white">
                        <div class="flex items-center gap-3">
                            <img
                                class="w-[2.5rem]"
                                src="@/assets/images/play-now/icon_safebox.webp"
                                alt=""
                            />
                            <div class="flex flex-col items-start">
                                <p
                                    class="text-[15px] font-extrabold text-[#666666]"
                                >
                                    公會金庫累積金幣
                                </p>
                                <p
                                    class="text-left text-lg text-[#F16327] font-bold"
                                >
                                    {{ formatWithCommas(clubInfo.cahbox, 2) }}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div
                        class="w-full text-[#666666] bg-white py-4 px-1 rounded-xl club-info-board"
                    >
                        <div class="flex justify-between">
                            <div class="font-bold">公會長</div>
                            <div class="font-bold">
                                {{ clubInfo.leader_name }}
                            </div>
                        </div>
                        <div class="flex justify-between">
                            <div class="font-bold">副會長</div>
                            <div class="font-bold">
                                {{
                                    clubInfo.vice_leader_name
                                        ? clubInfo.vice_leader_name
                                        : '-'
                                }}
                            </div>
                        </div>
                        <div class="flex justify-between">
                            <div class="font-bold">公會人數</div>
                            <div>
                                <span class="font-bold">
                                    {{ clubInfo.member_count }}
                                </span>
                                /
                                <span class="font-bold">
                                    {{ clubInfo.max_member_count }}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="text-center">
                        <ClubButton
                            v-if="!hasClub"
                            text="申請加入"
                            type="confirm"
                            @click="handleJoinClub"
                        />
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
