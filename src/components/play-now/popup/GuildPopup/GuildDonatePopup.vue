<script setup>
import { donate } from '@/api/club';
import GuildButton from '@/components/data-entry/buttons/ClubButton.vue';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useCountdown } from '@/composables/useCountdown';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, ref, useAttrs } from 'vue';
import { showReminder } from '../popupService';

const props = defineProps({
    cashbox: {
        type: Number,
        required: true
    }
});
const emit = defineEmits(['refresh']);
const attrs = useAttrs();

const timer = ref(3);
const { stop, reset, reminderTime } = useCountdown(timer.value);
const { officialProfile } = storeToRefs(useUserInfoStore());

const activeStep = ref(1);
const amount = ref(0);

const afterAmount = computed(() => {
    const userAfterAmount = officialProfile.value.amountPay - amount.value;
    const guildAfterAmount = props.cashbox + amount.value;

    return {
        user: userAfterAmount,
        guild: guildAfterAmount
    };
});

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
            showReminder('金庫捐獻成功');
            officialProfile.value.amountPay = afterAmount.value.user;
            attrs.onClose();
            emit('refresh');
        }
    } catch (err) {
        console.error('error');
    }
};
</script>

<template>
    <BasePopup :title="title">
        <template #content>
            <!-- 捐獻步驟 1 -->
            <div v-if="activeStep === 1" class="flex flex-col gap-y-4 px-4">
                <div class="flex items-center gap-x-2 bg-white rounded-md p-2">
                    <img src="@/assets/images/play-now/goldIcon.webp" alt="" />
                    <div>
                        <div class="text-[#FFC100]">遊戲幣餘額</div>
                        <NumberCounter
                            class="font-bold"
                            :end="officialProfile.amountPay"
                        />
                    </div>
                </div>
                <div class="flex items-center gap-x-2 bg-white rounded-md p-2">
                    <img src="@/assets/images/play-now/cashbox.webp" alt="" />
                    <div class="flex flex-col">
                        <div class="text-[#FFC100]">公會金庫累積金幣</div>
                        <NumberCounter class="font-bold" :end="props.cashbox" />
                    </div>
                </div>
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
                            class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                            @click="amount = 0"
                        />
                    </div>
                </div>
                <div class="mx-auto pb-4">
                    <GuildButton
                        type="primary"
                        text="確定"
                        class="w-28"
                        @click="goNextStep"
                    />
                </div>
            </div>
            <!-- 捐獻步驟 2 -->
            <div v-else class="flex flex-col gap-y-4 px-4">
                <div class="flex items-center gap-x-2 bg-white rounded-md p-2">
                    <img src="@/assets/images/play-now/goldIcon.webp" alt="" />
                    <div class="flex flex-col">
                        <div class="text-[#FFC100]">遊戲幣餘額</div>
                        <NumberCounter
                            class="font-bold"
                            :end="officialProfile.amountPay"
                        />
                        <!-- Emoji Unicode -->
                        <span class="mx-auto">&#x2B07;&#xFE0F;</span>
                        <NumberCounter
                            class="font-bold"
                            :end="afterAmount.user"
                        />
                    </div>
                </div>
                <div class="flex items-center gap-x-2 bg-white rounded-md p-2">
                    <img src="@/assets/images/play-now/cashbox.webp" alt="" />
                    <div class="flex flex-col">
                        <div class="text-[#FFC100]">公會金庫累積金幣</div>
                        <NumberCounter class="font-bold" :end="props.cashbox" />
                        <span class="mx-auto">&#x2B07;&#xFE0F;</span>
                        <NumberCounter
                            class="font-bold"
                            :end="afterAmount.guild"
                        />
                    </div>
                </div>
                <p class="text-center text-white">
                    請確定貢獻金額
                    <br />
                    是否正確
                </p>
                <div class="flex justify-around pb-4">
                    <GuildButton
                        type="primary"
                        :text="confirmState.text"
                        class="w-28"
                        :disabled="!confirmState.isEnabled"
                        @click="submitDonate"
                    />
                    <GuildButton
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
