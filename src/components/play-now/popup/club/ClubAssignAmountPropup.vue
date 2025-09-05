<script setup>
import { cashboxAssignment, memberList } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import DecimalInput from '@/components/input/DecimalInput.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['refresh']);

const { getAvatar } = useAvatarStore();
const { showReminder } = useReminderPopup();

const step = ref(1);
const amount = ref(0);
const members = ref([]);
const selectedMember = ref(null);
const isOpen = defineModel();

const title = computed(() => (step.value === 1 ? '金庫分配' : '金庫分配確認'));

const assignMember = (member) => {
    selectedMember.value = member;
    step.value = 2;
};

const validate = () => {
    if (amount.value > props.cashbox) {
        showReminder('分配金額不可超過金庫');
        return false;
    }
    return true;
};

const getMemberList = async () => {
    showLoading();
    try {
        const resp = await memberList();
        const { data } = resp.data;

        const { officialProfile } = useUserInfoStore();
        members.value =
            data.members.filter(
                (member) =>
                    member.user_seq_id !== officialProfile.seqUserId &&
                    !member.is_leader
            ) || [];
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const confirmAssign = async () => {
    if (!validate()) {
        return;
    }
    showLoading();
    try {
        const resp = await cashboxAssignment({
            amount: amount.value,
            target_user_id: selectedMember.value.user_id,
            remark: ''
        });

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('分配成功').then(() => {
                isOpen.value = false;
                emit('refresh');
            });
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getMemberList();
});
</script>

<template>
    <BasePopup :title="title" v-model="isOpen" :with-close-UI="true">
        <template #content>
            <div class="px-4 mb-4">
                <div
                    class="flex items-center gap-x-2 bg-white rounded-md p-2 club-info-board"
                >
                    <img
                        class="w-10 h-10"
                        src="@/assets/images/play-now/icon_safebox.webp"
                        alt=""
                    />
                    <div class="flex flex-col">
                        <div class="text-[#666666]">公會金庫累積金幣</div>
                        <NumberCounter
                            class="font-bold text-[#F16327]"
                            :end="props.cashbox"
                        />
                    </div>
                </div>
            </div>
            <!-- 分配 step 1 -->
            <template v-if="step === 1">
                <div class="flex flex-col gap-y-2 club-member-list">
                    <ul
                        v-if="members.length !== 0"
                        class="w-full px-2 flex flex-col gap-y-2 my-3 remove-default-scrollbar min-[400px]:px-4"
                    >
                        <li
                            v-for="member in members"
                            :key="member.id"
                            class="flex club-info-board bg-white p-2 justify-between items-center"
                        >
                            <div class="flex gap-2 items-center">
                                <div class="relative px-2">
                                    <img
                                        class="w-[60px] h-[40px] rounded-full"
                                        :src="
                                            getAvatar(
                                                member.user_seq_id,
                                                member.avatar
                                            )
                                        "
                                        alt=""
                                    />
                                    <img
                                        :src="userAvatarFrame"
                                        alt="公會圖片外框"
                                        class="w-[40px] h-[40px] rounded-full absolute top-0 left-2 z-1"
                                    />
                                </div>
                                <div class="w-full flex flex-col">
                                    <span
                                        class="text-left text-[#333333] text-sm w-fit mb-1"
                                    >
                                        {{ member.nickname }}
                                    </span>
                                    <div class="flex gap-2 items-center">
                                        <div
                                            class="text-[#333333] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-2 rounded text-sm"
                                        >
                                            vip
                                            {{ member.vip }}
                                        </div>
                                        <div
                                            class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                        >
                                            <div
                                                v-if="member.is_online"
                                                class="flex items-center text-[#63BF4A]"
                                            >
                                                <span
                                                    class="w-3 h-3 bg-[#0BE039] rounded-full inline-block mr-0.5"
                                                ></span>
                                                在線
                                            </div>
                                            <div
                                                v-else
                                                class="flex items-center text-[#CA3045]"
                                            >
                                                <span
                                                    class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block mr-0.5"
                                                ></span>
                                                離線
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ClubButton
                                type="primary"
                                text="分配"
                                size="xs"
                                @click="assignMember(member)"
                            />
                        </li>
                    </ul>
                    <div v-else class="w-full px-5 text-center my-5 mx-auto">
                        沒有會員
                    </div>
                </div>
            </template>

            <!-- 金庫分配確認 step 2 -->
            <template v-else>
                <div
                    v-if="selectedMember !== null"
                    class="w-full flex flex-col px-1 gap-y-2 pb-4 min-[400px]:px-4"
                >
                    <div
                        class="flex bg-white p-2 gap-1 justify-between items-center rounded club-info-board my-2"
                    >
                        <div class="w-full flex gap-2 items-center">
                            <div class="relative px-2">
                                <img
                                    class="w-[45px] h-[43px] rounded-full"
                                    :src="
                                        getAvatar(
                                            selectedMember.user_seq_id,
                                            selectedMember.avatar
                                        )
                                    "
                                    alt=""
                                />
                                <img
                                    :src="userAvatarFrame"
                                    alt="公會圖片外框"
                                    class="w-[45px] h-[44px] rounded-full absolute top-0 left-2 z-1"
                                />
                            </div>
                            <div class="w-fit flex flex-col">
                                <span
                                    class="text-left text-[#333333] text-sm mb-1"
                                >
                                    {{ selectedMember.nickname }}
                                </span>
                                <div class="flex gap-2 items-center">
                                    <div
                                        class="text-[#333333] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-2 rounded text-sm"
                                    >
                                        VIP
                                        {{ selectedMember.vip }}
                                    </div>
                                    <div
                                        class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                    >
                                        <div
                                            v-if="selectedMember.is_online"
                                            class="flex items-center text-[#63BF4A]"
                                        >
                                            <span
                                                class="w-3 h-3 bg-[#0BE039] rounded-full inline-block mr-0.5"
                                            ></span>
                                            在線
                                        </div>
                                        <div
                                            v-else
                                            class="flex items-center text-[#CA3045]"
                                        >
                                            <span
                                                class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block mr-0.5"
                                            ></span>
                                            離線
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="flex w-fit ml-auto text-[#CA3045]">
                                分配目標會員
                            </div>
                        </div>
                    </div>
                    <DecimalInput
                        v-model="amount"
                        type="number"
                        placeholder="請輸入金幣數量"
                        min="0"
                    >
                        <template #icon>
                            <X
                                class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                                @click="amount = 0"
                            />
                        </template>
                    </DecimalInput>
                    <div class="mx-auto">
                        <ClubButton
                            type="confirm"
                            text="確定"
                            size="sm"
                            @click="confirmAssign"
                        />
                    </div>
                </div>
            </template>
        </template>
    </BasePopup>
</template>

<style scoped>
.club-member-list {
    position: relative;
    ul {
        max-height: calc(100vh - 290px);
        overflow: auto;
    }
    &::before {
        content: '';
        border-radius: 16px;
        width: 75%;
        height: 2px;
        position: absolute;
        top: -0px;
        left: 50%;
        transform: translateX(-50%);
        background-image: linear-gradient(
            to right,
            #d3c89700,
            #c19b87,
            #fffae200
        );
    }
}
</style>
