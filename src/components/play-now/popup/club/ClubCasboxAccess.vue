<script setup>
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import IntervalButton from '@/components/data-entry/buttons/IntervalButton.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import AmountChange from '../../club/AmountChange.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import constant from '@/utils/constant';
import {
    closeSound,
    isSoundsOpen,
    setSound,
    normalBtnSound,
    subMenuBtnSound
} from '@/utils/soundsManager';
import { cashboxOperate } from '@/api/club';
import DecimalInput from '@/components/input/DecimalInput.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['refresh']);
const { officialProfile } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();

const uStore = useUserInfoStore();
const isOpen = defineModel();

const currentTab = ref('withdraw');
const step = ref(1);
const amount = ref(0);
const donated = ref(false);

const popupTitle = computed(() => {
    if (currentTab.value === 'withdraw' && step.value !== 1) {
        return '提領確認';
    }
    if (currentTab.value === 'deposit' && step.value !== 1) {
        return '存入確認';
    }
    return '金庫存取';
});

const handleGoPrevious = () => {
    setSound(closeSound, isSoundsOpen);
    step.value = 1;
    amount.value = 0;
};

const validate = async () => {
    if (amount.value <= 0) {
        const type = currentTab.value === 'withdraw' ? '提領' : '存入';
        await showReminder(`請確認${type}金額`);
        return false;
    }
    if (currentTab.value === 'withdraw' && amount.value > props.cashbox) {
        await showReminder('提領金額不可超過金庫金額');
        amount.value = props.cashbox;
        return false;
    }

    if (
        currentTab.value === 'deposit' &&
        amount.value > officialProfile.value.amountPay
    ) {
        await showReminder('存入金額不可超過餘額');
        amount.value = officialProfile.value.amountPay;
        return false;
    }

    return true;
};

const handleChangeTabs = (tab) => {
    setSound(subMenuBtnSound, isSoundsOpen);
    currentTab.value = tab;
};

const goNext = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (currentTab.value === 'withdraw') {
        const isValid = await validate();
        if (!isValid) {
            return;
        }
    }
    if (currentTab.value === 'deposit') {
        const isValid = await validate();
        if (!isValid) {
            return;
        }
    }
    step.value = 2;
};

const operateCashbox = async (operateType) => {
    setSound(normalBtnSound, isSoundsOpen);
    showLoading();
    try {
        const resp = await cashboxOperate({
            amount: amount.value,
            type: operateType,
            remark: ''
        });

        const { code } = resp.data;

        if (code === constant.ResponseCode.Success) {
            const successMessage =
                operateType === constant.ClubOperateType.Withdraw
                    ? '金庫提領成功'
                    : '金庫存入成功';

            await showReminder(successMessage).then(async () => {
                isOpen.value = false;
                await uStore.updateCoin();
                donated.value = true;
            });
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

watch(
    () => currentTab.value,
    () => {
        amount.value = 0;
    }
);

onBeforeUnmount(() => {
    if (donated.value) emit('refresh');
});
</script>

<template>
    <BasePopup :title="popupTitle" v-model="isOpen">
        <template #content>
            <div class="min-[400px]:px-4">
                <!-- Header -->
                <div
                    v-if="step === 1"
                    class="flex px-10 mb-4 justify-center gap-x-5"
                >
                    <button
                        :class="
                            currentTab === 'withdraw' ? 'actived' : 'normal'
                        "
                        class="px-2 py-1 rounded-[100px] w-[40%] text-white withdraw-btn"
                        @click="handleChangeTabs('withdraw')"
                    >
                        提領
                    </button>
                    <button
                        :class="currentTab === 'deposit' ? 'actived' : 'normal'"
                        class="px-2.5 py-2 rounded-[100px] w-[40%] text-white deposit-btn"
                        @click="handleChangeTabs('deposit')"
                    >
                        存入
                    </button>
                </div>

                <!-- 提領 -->
                <div
                    v-if="currentTab === 'withdraw'"
                    class="flex flex-col gap-4 px-4"
                >
                    <template v-if="step === 1">
                        <AmountChange
                            :cashbox="props.cashbox"
                            :change-amount="amount"
                            :is-confirm="false"
                            :operate-type="constant.ClubOperateType.Withdraw"
                        />
                        <DecimalInput
                            v-model="amount"
                            placeholder="請輸入提領金額"
                            type="number"
                            min="0"
                        >
                            <template #icon>
                                <X
                                    v-if="amount"
                                    class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                                    @click="amount = 0"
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
                                :change-amount="amount"
                                :is-confirm="true"
                                :operate-type="
                                    constant.ClubOperateType.Withdraw
                                "
                            />
                            <p class="text-[#666666] text-center">
                                請確定提領金額是否正確
                            </p>
                            <div class="flex justify-center gap-x-11">
                                <ClubButton
                                    type="delete"
                                    text="取消"
                                    size="sm"
                                    @click="handleGoPrevious"
                                />
                                <IntervalButton
                                    @submit="
                                        operateCashbox(
                                            constant.ClubOperateType.Withdraw
                                        )
                                    "
                                />
                            </div>
                        </div>
                    </template>
                </div>

                <!-- 存入 -->
                <div v-else>
                    <template v-if="step === 1">
                        <div class="flex flex-col gap-y-4 pb-4 px-4">
                            <AmountChange
                                :cashbox="props.cashbox"
                                :change-amount="amount"
                                :is-confirm="false"
                                :operate-type="constant.ClubOperateType.Deposit"
                            />
                            <DecimalInput
                                v-model="amount"
                                placeholder="請輸入存入金額"
                                type="number"
                                min="0"
                            >
                                <template #icon>
                                    <X
                                        v-if="amount"
                                        class="absolute right-[3%] text-white bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                                        @click="amount = 0"
                                    />
                                </template>
                            </DecimalInput>
                            <div class="flex justify-center">
                                <ClubButton
                                    type="confirm"
                                    text="確定"
                                    size="sm"
                                    @click="goNext"
                                />
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="flex flex-col gap-y-4 pb-4">
                            <AmountChange
                                :cashbox="props.cashbox"
                                :change-amount="amount"
                                :is-confirm="true"
                                :operate-type="constant.ClubOperateType.Deposit"
                            />
                            <p class="text-center text-[#666666]">
                                請確定存入金額 是否正確
                            </p>
                            <div class="flex justify-center gap-x-11">
                                <ClubButton
                                    type="delete"
                                    text="取消"
                                    size="sm"
                                    @click="handleGoPrevious"
                                />
                                <IntervalButton
                                    @submit="
                                        operateCashbox(
                                            constant.ClubOperateType.Deposit
                                        )
                                    "
                                />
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
