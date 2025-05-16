<script setup>
import { donate } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useCountdown } from '@/composables/useCountdown';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, ref, useAttrs } from 'vue';
import AmountChange from '../../club/AmountChange.vue';
import { showReminder } from '../popupService';

const props = defineProps({
    cashbox: {
        type: Number,
        required: true
    }
});
const emit = defineEmits(['refresh']);

const timer = ref(3);
const { stop, reset, reminderTime } = useCountdown(timer.value);
const { officialProfile } = storeToRefs(useUserInfoStore());

const activeStep = ref(1);
const amount = ref(0);
const isOpen = defineModel();

const confirmState = computed(() => {
    const isEnabled = reminderTime.value === 0;
    const text = isEnabled ? '確定' : `確定(${reminderTime.value})`;
    return { isEnabled, text };
});

const title = computed(() =>
    activeStep.value === 1 ? '金庫捐獻' : '捐獻確認'
);
const goNextStep = () => {
    activeStep.value = 2;
    reset(timer.value);
};

const goPrevStep = () => {
    activeStep.value = 1;
    stop();
    timer.value = 3;
};

const submitDonate = async () => {
    try {
        const result = await donate({
            amount: amount.value
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('金庫捐獻成功').then(() => {
                officialProfile.value.amountPay = afterAmount.value.user;
                isOpen.value = false;
                emit('refresh');
            });
        }
    } catch (err) {
        console.error('error');
    }
};
</script>

<template>
    <BasePopup :title="title" v-model="isOpen">
        <template #content>
            <!-- 捐獻步驟 1 -->
            <div v-if="activeStep === 1" class="flex flex-col gap-y-4 px-4">
                <AmountChange
                    :cashbox="props.cashbox"
                    :change-amount="amount"
                    :is-confirm="activeStep !== 1"
                />

                <div class="flex justify-center">
                    <div class="relative">
                        <input
                            v-model="amount"
                            type="number"
                            placeholder="請輸入捐獻金額"
                            min="0"
                            class="w-full rounded-lg py-2 px-4"
                        />
                        <X
                            class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                            @click="amount = 0"
                        />
                    </div>
                </div>
                <div class="mx-auto pb-4">
                    <ClubButton
                        type="primary"
                        text="確定"
                        class="w-28"
                        @click="goNextStep"
                    />
                </div>
            </div>
            <!-- 捐獻步驟 2 -->
            <div v-else class="flex flex-col gap-y-4 px-4">
                <AmountChange
                    :cashbox="props.cashbox"
                    :change-amount="amount"
                    :is-confirm="activeStep !== 1"
                />

                <p class="text-center text-white">
                    請確定貢獻金額
                    <br />
                    是否正確
                </p>
                <div class="flex justify-around pb-4">
                    <ClubButton
                        type="primary"
                        :text="confirmState.text"
                        class="w-28"
                        :disabled="!confirmState.isEnabled"
                        @click="submitDonate"
                    />
                    <ClubButton
                        type="secondary"
                        text="取消"
                        class="w-28"
                        @click="goPrevStep"
                    />
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
