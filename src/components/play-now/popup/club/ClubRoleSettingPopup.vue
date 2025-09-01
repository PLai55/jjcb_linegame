<script setup>
import { memberList, modifyVice } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import constant from '@/utils/constant';
import { ChevronDown } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import { changeLeader } from '@/api/club';

const { getAvatar } = useAvatarStore();

const { showReminder } = useReminderPopup();

const isOpen = defineModel();
const selectedRole = ref(null);
const dropDownOpen = ref(false);
const currentStep = ref(1);
const currentTitle = computed(() =>
    currentStep.value === 1 ? '階級調整' : '溫馨提醒'
);

const toggleDropdown = () => {
    dropDownOpen.value = !dropDownOpen.value;
};
const props = defineProps({
    selectedMember: {
        type: Object,
        required: true
    },
    currentRole: String
});
const emit = defineEmits(['refresh']);

const selectRole = (role) => {
    selectedRole.value = role;
    dropDownOpen.value = false;
};
const allroles = [
    {
        label: '會長',
        value: 'leader'
    },
    {
        label: '副會長',
        value: 'viceLeader'
    },
    {
        label: '一般會員',
        value: 'member'
    }
];

const roles = allroles.filter((role) => role.label !== props.currentRole);
const goNextStep = async () => {
    if (!selectedRole.value) {
        showReminder('請先選擇階級');
        return;
    }
    if (selectedRole.value.value !== 'leader') {
        await submitModifyVice();
        return;
    }
    currentStep.value = 2;
};

const goPrevious = () => {
    currentStep.value = 1;
};
const submitModifyVice = async () => {
    const userId =
        selectedRole.value.value === 'member' // 取消副會長 '00000000-0000-0000-0000-000000000000'
            ? '00000000-0000-0000-0000-000000000000'
            : props.selectedMember?.user_id;
    try {
        let res;
        if (selectedRole.value.value === 'leader') {
            const payload = { member_id: userId };
            res = await changeLeader(payload);
        } else {
            const payload = { new_vice_leader_user_id: userId };
            res = await modifyVice(payload);
        }

        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('操作完成').then(() => {
                isOpen.value = false;
                emit('refresh');
            });
        }
    } catch (error) {
        console.error('修改失敗:', error);
    }
};
</script>

<template>
    <BasePopup :title="currentTitle" v-model="isOpen" @close="isOpen = false">
        <template #content>
            <template v-if="currentStep === 1">
                <div class="px-6 w-[90%] mx-auto">
                    <div
                        class="flex bg-[#ffffff] p-2 gap-1 justify-between items-center rounded mb-4 club-info-board"
                    >
                        <div class="flex gap-2 items-center">
                            <div class="relative">
                                <img
                                    class="w-[3.5rem] h-10 rounded-full"
                                    :src="
                                        getAvatar(
                                            props.selectedMember?.user_seq_id,
                                            props.selectedMember?.avatar
                                        )
                                    "
                                    alt=""
                                />
                                <img
                                    :src="userAvatarFrame"
                                    alt="公會圖片外框"
                                    class="w-[45px] h-[44px] rounded-full absolute top-0 left-0 z-1"
                                />
                            </div>

                            <div class="w-full flex flex-col">
                                <div class="text-left">
                                    <span class="text-[#333333] text-sm">
                                        {{ props.selectedMember?.nickname }}
                                    </span>
                                </div>
                                <div class="flex gap-2 items-center">
                                    <div
                                        class="text-[#50320E] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-3 rounded text-sm"
                                    >
                                        <span class="title-shadow-effect">
                                            VIP
                                            {{ props.selectedMember?.vip }}
                                        </span>
                                    </div>
                                    <div
                                        class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                    >
                                        <span
                                            v-if="
                                                props.selectedMember?.is_online
                                            "
                                            class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                        ></span>
                                        <span
                                            v-else
                                            class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                        ></span>

                                        <span
                                            v-if="
                                                props.selectedMember?.is_online
                                            "
                                            class="text-[#63BF4A]"
                                        >
                                            在線
                                        </span>
                                        <span v-else class="text-[#CA3045]">
                                            離線
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="mr-2 text-center">
                            <div class="text-[#666666] text-sm">階級</div>
                            <div
                                class="text-[#CA3045] text-sm whitespace-nowrap"
                            >
                                {{ currentRole }}
                            </div>
                        </div>
                    </div>
                    <div
                        @click="toggleDropdown"
                        class="text-center cursor-pointer text-[#666666] bg-white rounded-md py-2 relative"
                    >
                        {{ selectedRole?.label || '請選擇階級' }}

                        <div
                            class="absolute top-[50%] right-4 -translate-y-1/2"
                        >
                            <ChevronDown
                                :class="{ 'rotate-180': dropDownOpen }"
                            />
                        </div>
                    </div>
                    <div
                        v-if="dropDownOpen"
                        class="text-center bg-white rounded-md flex flex-col"
                    >
                        <button
                            v-for="role in roles"
                            :key="role.value"
                            class="py-2 hover:bg-[#FFE4D4] cursor-pointer"
                            @click="selectRole(role)"
                        >
                            {{ role.label }}
                        </button>
                    </div>
                    <div class="text-center my-4">
                        <ClubButton
                            type="confirm"
                            text="確定"
                            size="sm"
                            @click="goNextStep"
                        />
                    </div>
                </div>
            </template>
            <!-- 階級調整若是交接會長或是剔除會員 step 2 -->
            <template v-else>
                <div
                    class="px-6 w-[90%] mx-auto text-center flex flex-col gap-1 justify-start"
                >
                    <p class="text-[15px]">
                        是否確定將會長交接給「{{ selectedMember.nickname }}」?
                    </p>
                    <p class="text-sm text-[#CA3045]">*交接後將成為一般會員</p>
                </div>
                <div class="flex flex-row mt-4 justify-center gap-x-5">
                    <ClubButton
                        type="confirm"
                        text="確認"
                        size="sm"
                        @click="submitModifyVice"
                    />
                    <ClubButton
                        type="delete"
                        text="取消"
                        size="sm"
                        @click="goPrevious"
                    />
                </div>
                <!-- <div class="content">
                    <div class="">
                        <h3 class="text-lg">
                            是否確定將會長交接給「{{ selectedMember.nickname }}]
                        </h3>
                        <p class="text-sm text-[#CA3045]">
                            *交接後將成為一般會員
                        </p>
                        <div>
                            <ClubButton
                                type="confirm"
                                text="確認"
                                size="sm"
                                @click=""
                            />
                            <ClubButton
                                type="delete"
                                text="取消"
                                size="sm"
                                @click=""
                            />
                        </div>
                    </div>
                </div> -->
            </template>
        </template>
    </BasePopup>
</template>

<style scoped>
.title-shadow-effect {
    text-shadow: 0px 2px #fff;
}
</style>
