<script setup>
import { cashboxAssignment, memberList } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { showReminder } from '../popupService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const { getAvatar } = useAvatarStore();

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['refresh']);

const safeAmount = computed(() =>
    props.cashbox - 100000 < 0 ? 0 : props.cashbox - 100000
);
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

const handleChange = () => {
    if (amount.value > safeAmount.value) {
        amount.value = safeAmount.value;
    }
};

const validate = async () => {
    if (amount.value > safeAmount.value) {
        await showReminder('金庫需預留10萬');
        return false;
    }

    return true;
};

const getMemberList = async () => {
    showLoading();
    try {
        const resp = await memberList();
        const { data } = resp.data;

        if (data.length !== 0) {
            const { officialProfile } = useUserInfoStore();
            members.value = data.members.filter(
                (member) => member.user_seq_id !== officialProfile.seqUserId
            );
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const confirmAssign = async () => {
    const isValid = await validate();
    if (!isValid) {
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
    <BasePopup :title="title" v-model="isOpen">
        <template #content>
            <div class="px-4 mb-2">
                <div class="flex items-center gap-x-2 bg-white rounded-md p-2">
                    <img
                        class="w-10 h-10"
                        src="@/assets/images/play-now/icon_safebox.webp"
                        alt=""
                    />
                    <div class="flex flex-col">
                        <div class="text-[#FFC100]">公會金庫累積金幣</div>
                        <NumberCounter class="font-bold" :end="props.cashbox" />
                    </div>
                </div>
            </div>
            <!-- 分配 step 1 -->
            <template v-if="step === 1">
                <div class="px-4 flex flex-col gap-y-2 pb-4">
                    <div class="text-center text-white">請選擇要分配的成員</div>
                    <ul class="flex flex-col gap-y-2 max-h-96 overflow-y-auto">
                        <li
                            v-for="member in members"
                            :key="member.id"
                            class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded"
                        >
                            <div class="flex gap-2 items-center">
                                <img
                                    class="w-10 h-10 rounded-full"
                                    :src="
                                        getAvatar(
                                            member.user_seq_id,
                                            member.avatar
                                        )
                                    "
                                    alt=""
                                />
                                <div class="w-full flex flex-col">
                                    <span
                                        class="text-left text-white text-sm w-fit"
                                    >
                                        {{ member.nickname }}
                                    </span>
                                    <div class="flex gap-2 items-center">
                                        <div
                                            class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                                        >
                                            vip
                                            {{ member.vip }}
                                        </div>
                                        <div
                                            class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                        >
                                            <span
                                                v-if="member.is_online"
                                                class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                            ></span>
                                            <span
                                                v-else
                                                class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                            ></span>
                                            在線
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
                </div>
            </template>

            <!-- 金庫分配確認 step 2 -->
            <template v-else>
                <div
                    v-if="selectedMember !== null"
                    class="w-full flex flex-col px-4 gap-y-2 pb-4"
                >
                    <div
                        class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded"
                    >
                        <div class="w-full flex gap-2 items-center">
                            <img
                                class="w-10 h-10 rounded-full"
                                :src="
                                    getAvatar(
                                        selectedMember.user_seq_id,
                                        selectedMember.avatar
                                    )
                                "
                                alt=""
                            />
                            <div class="w-fit flex flex-col">
                                <span class="text-left text-white text-sm">
                                    {{ selectedMember.nickname }}
                                </span>
                                <div class="flex gap-2 items-center">
                                    <div
                                        class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                                    >
                                        VIP
                                        {{ selectedMember.vip }}
                                    </div>
                                    <div
                                        class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                    >
                                        <span
                                            v-if="selectedMember.is_online"
                                            class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                        ></span>
                                        <span
                                            v-else
                                            class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                        ></span>
                                        在線
                                    </div>
                                </div>
                            </div>
                            <div class="flex w-fit ml-auto text-yellow-300">
                                分配目標會員
                            </div>
                        </div>
                    </div>

                    <div class="flex justify-center">
                        <div class="relative">
                            <input
                                v-model="amount"
                                type="number"
                                placeholder="請輸入金幣數量"
                                min="0"
                                @change="handleChange"
                                class="w-full rounded-lg py-2 px-4"
                            />
                            <X
                                class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                                @click="amount = 0"
                            />
                        </div>
                    </div>
                    <p class="text-center text-white">
                        請選擇要分配的會員
                        <br />
                        金庫需預留10萬
                        <br />
                        最多分配金額為
                        <br />
                        {{ formatWithCommas(safeAmount) }}
                    </p>
                    <div class="mx-auto">
                        <ClubButton
                            type="primary"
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

<style></style>
