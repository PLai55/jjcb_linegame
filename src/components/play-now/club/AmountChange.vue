<script setup>
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    },
    changeAmount: {
        type: Number,
        default: 0
    },
    isConfirm: {
        type: Boolean,
        default: false
    },
    operateType: {
        type: Number,
        default: 1
    }
});

const { officialProfile } = storeToRefs(useUserInfoStore());

const afterAmount = computed(() => {
    let userAfterAmount = 0;
    let guildAfterAmount = 0;

    if (props.operateType === constant.ClubOperateType.Withdraw) {
        userAfterAmount = officialProfile.value.amountPay + props.changeAmount;
        guildAfterAmount = props.cashbox - props.changeAmount;
    } else {
        userAfterAmount = officialProfile.value.amountPay - props.changeAmount;
        guildAfterAmount = props.cashbox + props.changeAmount;
    }
    return {
        user: userAfterAmount,
        guild: guildAfterAmount
    };
});
</script>
<template>
    <template v-if="!isConfirm">
        <div class="flex flex-col gap-y-4">
            <div
                class="flex items-center gap-x-3 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    alt=""
                    class="h-[30px] w-[30px]"
                />
                <div>
                    <div class="text-[#666666] font-black">遊戲幣餘額</div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="officialProfile.amountPay"
                    />
                </div>
            </div>
            <div
                class="flex items-center gap-x-3 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    class="h-[30px] w-[30px]"
                    src="@/assets/images/play-now/icon_safebox.webp"
                    alt=""
                />
                <div class="flex flex-col">
                    <div class="text-[#666666] font-black">
                        公會金庫累積金幣
                    </div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="props.cashbox"
                    />
                </div>
            </div>
        </div>
    </template>
    <template v-else>
        <div class="flex flex-col gap-y-2">
            <div
                class="flex items-center gap-x-2 bg-white rounded-md p-2 club-info-board mb-3"
            >
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    class="w-[30px] h-[30px]"
                    alt=""
                />
                <div class="flex flex-col">
                    <div class="text-[#666666]">遊戲幣餘額</div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="officialProfile.amountPay"
                    />
                    <!-- Emoji Unicode -->
                    <span>&#x2B07;&#xFE0F;</span>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="afterAmount.user"
                    />
                </div>
            </div>
            <div
                class="flex items-center gap-x-2 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    class="w-[30px] h-[30px]"
                    src="@/assets/images/play-now/icon_safebox.webp"
                    alt=""
                />
                <div class="flex flex-col">
                    <div class="text-[#666666] font-black">
                        公會金庫累積金幣
                    </div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="props.cashbox"
                    />
                    <span>&#x2B07;&#xFE0F;</span>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="afterAmount.guild"
                    />
                </div>
            </div>
        </div>
    </template>
</template>
