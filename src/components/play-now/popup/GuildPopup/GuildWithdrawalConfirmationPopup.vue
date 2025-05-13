<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { operateVault } from '@/api/club';
import { exchangeCoin } from '@/api/game';
import { storeToRefs } from 'pinia';
const { officialProfile } = storeToRefs(useUserInfoStore());
const emit = defineEmits(['update:modelValue']);
const props = defineProps({
    amount: Number,
    remaining: Number
});

const handleConfirm = async () => {
    const Withdraw = {
        amount: props.amount,
        remark: '公會金庫提領',
        type: 2
    };

    try {
        await operateVault(Withdraw);
        const response = await exchangeCoin();
        const { data } = response.data;
        useUserInfoStore().setOfficialProfile(data);
        emit('update:modelValue', false);
    } catch (error) {
        console.error('API 錯誤', error);
    }
};

// 使用funtion算小數點,最多2位至少2位,取千分位
function formatWithComma(n) {
    return n.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
</script>

<template>
    <BasePopup :title="'提領確認'">
        <template #content>
            <div class="px-5">
                <div
                    class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                >
                    <div>
                        <img
                            class="w-[30px]"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                    </div>
                    <div>
                        <div class="text-[#FFC100]">遊戲幣餘額</div>
                        <div class="text-[#000000] font-bold">
                            <NumberCounter :end="officialProfile.amountPay" />
                        </div>

                        <div class="text-[#000000]">
                            {{ formatWithComma(remaining) }}
                        </div>
                    </div>
                </div>
                <div
                    class="flex items-center gap-3 bg-white rounded-md p-2 mb-4"
                >
                    <div>
                        <img
                            class="w-[30px]"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                    </div>
                    <div>
                        <div class="text-[#FFC100]">公會金庫累積金幣</div>
                        <div class="text-[#000000] font-bold"></div>
                    </div>
                </div>

                <div class="text-center text-white">請確定提領金額是否正確</div>

                <div class="flex justify-between my-3">
                    <div
                        class="text-[sm] bg-[#5BC699] text-white text-center px-6 py-1 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] w-[40%]"
                        @click="handleConfirm"
                    >
                        確定
                    </div>
                    <div
                        class="text-[#F4B83F] bg-[#B03C5E] px-6 py-1 rounded-full font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px] w-[40%] text-center"
                        @click="emit('update:modelValue', false)"
                    >
                        取消
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
