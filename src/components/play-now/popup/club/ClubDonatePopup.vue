<script setup>
import { donate } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useCountdown } from '@/composables/useCountdown';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { computed, onBeforeUnmount, ref } from 'vue';
import AmountChange from '../../club/AmountChange.vue';
import DecimalInput from '@/components/input/DecimalInput.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { storeToRefs } from 'pinia';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const props = defineProps({
    cashbox: {
        type: Number,
        required: true
    }
});
const emit = defineEmits(['refresh']);
const { officialProfile } = storeToRefs(useUserInfoStore());
const timer = ref(3);
const { stop, reset, reminderTime } = useCountdown(timer.value);
const { showReminder } = useReminderPopup();

const activeStep = ref(1);
const amount = ref(0);
const isOpen = defineModel();
const isDonated = ref(null);

const confirmState = computed(() => {
    const isEnabled = reminderTime.value === 0;
    const text = isEnabled ? '確定' : `確定(${reminderTime.value})`;
    return { isEnabled, text };
});

const title = computed(() =>
    activeStep.value === 1 ? '金庫捐獻' : '捐獻確認'
);
const goNextStep = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (amount.value <= 0) {
        await showReminder('請輸入捐獻金額');
        return;
    } else if (amount.value > officialProfile.value.amountPay) {
        await showReminder('捐獻金額不可超過餘額');
        amount.value = officialProfile.value.amountPay;
        return;
    }
    activeStep.value = 2;
    reset(timer.value);
};

const goPrevStep = () => {
    setSound(closeSound, isSoundsOpen);
    activeStep.value = 1;
    amount.value = 0;
    stop();
    timer.value = 3;
};

const submitDonate = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    try {
        const result = await donate({
            amount: amount.value
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            const { updateCoin } = useUserInfoStore();
            await showReminder('金庫捐獻成功').then(async () => {
                isOpen.value = false;
                await updateCoin();
                isDonated.value = true;
            });
        }
    } catch (err) {
        console.error('error', err);
    }
};
onBeforeUnmount(() => {
    if (isDonated.value) emit('refresh');
});
</script>

<template>
    <BasePopup :title="title" v-model="isOpen">
        <template #content>
            <!-- 捐獻步驟 1 -->
            <div v-if="activeStep === 1" class="flex flex-col gap-y-4 px-10">
                <AmountChange
                    :cashbox="props.cashbox"
                    :change-amount="amount"
                    :is-confirm="activeStep !== 1"
                />
                <DecimalInput
                    v-model="amount"
                    placeholder="請輸入捐獻金額"
                    type="number"
                    min="0"
                >
                    <template #icon>
                        <X
                            v-if="amount"
                            :stroke-width="2"
                            class="absolute right-[3%] text-white bg-[#999999] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                            @click="amount = 0"
                        />
                    </template>
                </DecimalInput>
                <div class="mx-auto pb-4">
                    <ClubButton
                        type="confirm"
                        text="確定"
                        class="w-28"
                        @click="goNextStep"
                    />
                </div>
            </div>
            <!-- 捐獻步驟 2 -->
            <div v-else class="flex flex-col gap-y-4 px-10">
                <AmountChange
                    :cashbox="props.cashbox"
                    :change-amount="amount"
                    :is-confirm="activeStep !== 1"
                />

                <p class="text-center text-[#666666]">請確定捐獻金額是否正確</p>
                <div class="flex justify-around pb-4">
                    <ClubButton
                        type="delete"
                        text="取消"
                        class="w-28"
                        @click="goPrevStep"
                    />
                    <ClubButton
                        :type="confirmState.isEnabled ? 'confirm' : 'disabled'"
                        :text="confirmState.text"
                        class="w-28"
                        :disabled="!confirmState.isEnabled"
                        @click="submitDonate"
                    />
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
