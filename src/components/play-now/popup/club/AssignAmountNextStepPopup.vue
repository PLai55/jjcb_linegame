<script setup>
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import IntervalButton from '@/components/data-entry/buttons/IntervalButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import AmountChange from '../../club/AmountChange.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import constant from '@/utils/constant';
import DecimalInput from '@/components/input/DecimalInput.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import {
    normalBtnSound,
    setSound,
    isSoundsOpen,
    closeSound
} from '@/utils/soundsManager';
import { cashboxAssignment } from '@/api/club';

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    },
    selectedMember: {
        type: Object,
        default: {}
    }
});
const uStore = useUserInfoStore();
const emit = defineEmits(['refresh']);
const { showReminder } = useReminderPopup();

const isOpen = defineModel();

const step = ref(1);
const amount = ref('');

const handleGoPrevious = () => {
    setSound(closeSound, isSoundsOpen);
    step.value = 1;
    amount.value = 0;
};

const validate = async () => {
    if (amount.value <= 0) {
        await showReminder(`請輸入分配金額`);
        return false;
    }
    if (amount.value > props.cashbox) {
        await showReminder('分配金額不可超過金庫金額');
        amount.value = props.cashbox;
        return false;
    }

    return true;
};

const goNext = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    const isValid = await validate();
    if (!isValid) return;
    step.value = 2;
};

const operateCashbox = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    showLoading();
    if (!validate()) {
        return;
    }
    try {
        const resp = await cashboxAssignment({
            amount: amount.value,
            target_user_id: props.selectedMember.user_id,
            remark: ''
        });

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('分配成功').then(async () => {
                isOpen.value = false;
                await uStore.updateCoin();
                emit('refresh');
            });
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};
</script>

<template>
    <BasePopup :title="'金庫分配確認'" v-model="isOpen">
        <template #content>
            <div class="min-[400px]:px-4">
                <div class="flex flex-col gap-4 px-4">
                    <template v-if="step === 1">
                        <AmountChange
                            :cashbox="props.cashbox"
                            :is-assignment-process="true"
                            :member-info="props.selectedMember"
                            :change-amount="amount"
                            :is-confirm="false"
                            :operate-type="constant.ClubOperateType.Assign"
                        />
                        <DecimalInput
                            v-model="amount"
                            placeholder="請輸入分配金額"
                            type="number"
                            min="0"
                        >
                            <template #icon>
                                <X
                                    class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                                    @click="amount = ''"
                                />
                            </template>
                        </DecimalInput>
                        <div class="flex justify-center mb-4">
                            <ClubButton
                                type="confirm"
                                text="確定"
                                size="sm"
                                @click="goNext"
                            />
                        </div>
                    </template>
                    <template v-else>
                        <div class="flex flex-col gap-y-4 pb-4">
                            <AmountChange
                                :cashbox="props.cashbox"
                                :is-assignment-process="true"
                                :member-info="props.selectedMember"
                                :change-amount="amount"
                                :is-confirm="true"
                                :operate-type="constant.ClubOperateType.Assign"
                            />
                            <p class="text-[#666666] text-center">
                                請確定分配金額是否正確
                            </p>
                            <div class="flex justify-center gap-x-11">
                                <ClubButton
                                    type="delete"
                                    text="取消"
                                    size="sm"
                                    @click="handleGoPrevious"
                                />
                                <IntervalButton @submit="operateCashbox" />
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style scoped>
.normal,
.actived {
    border-radius: 8px;
    display: inline-block;
    width: 150px;
    padding: 8px 10px;
    box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);
}
.normal {
    background-image: linear-gradient(to bottom, #c69f88, #b48069);
    display: block;
    border-radius: 8px;
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
}

.actived {
    background-image: linear-gradient(to bottom, #4c2615, #ac692e);
}
</style>
