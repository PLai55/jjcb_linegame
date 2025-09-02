<script setup>
import { memberList } from '@/api/club';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import { onMounted } from 'vue';
const { getAvatar } = useAvatarStore();

const props = defineProps({
    cashbox: {
        type: Number,
        default: 0
    },
    changeAmount: {
        type: [Number, String],
        default: 0
    },
    isConfirm: {
        type: Boolean,
        default: false
    },
    operateType: {
        type: Number,
        default: 1
    },
    isAssignmentProcess: {
        type: Boolean,
        default: false
    },
    memberInfo: Object
});

const { officialProfile } = storeToRefs(useUserInfoStore());

const afterAmount = computed(() => {
    let userAfterAmount = 0;
    let guildAfterAmount = 0;

    if (props.operateType === constant.ClubOperateType.Withdraw) {
        userAfterAmount = officialProfile.value.amountPay + props.changeAmount;
        guildAfterAmount = props.cashbox - props.changeAmount;
    } else if (props.operateType === constant.ClubOperateType.Deposit) {
        userAfterAmount = officialProfile.value.amountPay - props.changeAmount;
        guildAfterAmount = props.cashbox + props.changeAmount;
    } else {
        userAfterAmount = officialProfile.value.amountPay + props.changeAmount;
        guildAfterAmount = props.cashbox - props.changeAmount;
    }
    return {
        user: userAfterAmount,
        guild: guildAfterAmount
    };
});
</script>
<template>
    <template v-if="!isConfirm">
        <div
            class="flex gap-y-4"
            :class="!isAssignmentProcess ? 'flex-col' : 'flex-col-reverse'"
        >
            <div
                v-if="!isAssignmentProcess"
                class="flex items-center gap-x-3 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    alt=""
                    class="h-[40px] w-[40px]"
                />
                <div>
                    <div class="text-[#666666] font-black">遊戲幣餘額</div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="officialProfile.amountPay"
                    />
                </div>
            </div>
            <div v-else>
                <div class="flex gap-1 items-center club-info-board bg-white">
                    <div class="relative w-[15%]">
                        <img
                            class="w-[40px] h-[40px] rounded-full"
                            :src="
                                getAvatar(memberInfo.user_id, memberInfo.avatar)
                            "
                            alt=""
                        />
                        <img
                            :src="userAvatarFrame"
                            alt="公會圖片外框"
                            class="w-[40px] h-[40px] rounded-full absolute top-0 left-0 z-1"
                        />
                    </div>
                    <div class="flex justify-between items-center w-[85%]">
                        <div class="flex-col">
                            <span class="text-left text-[#333333] w-fit mb-1">
                                {{ memberInfo.nickname }}
                            </span>
                            <div class="flex gap-2 items-center">
                                <div
                                    class="text-[#333333] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-2 rounded text-sm"
                                >
                                    vip
                                    {{ memberInfo.vip }}
                                </div>
                                <div
                                    class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                >
                                    <div
                                        v-if="memberInfo.is_online"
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
                        <div>
                            <p class="text-[#CA3045]">分配目標</p>
                        </div>
                    </div>
                </div>
            </div>
            <div
                class="flex items-center gap-x-3 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    class="h-[40px] w-[40px]"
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
        <div
            class="flex flex-col gap-y-2"
            :class="isAssignmentProcess ? 'flex-col-reverse' : 'flex-col'"
        >
            <div
                v-if="!isAssignmentProcess"
                class="flex items-center gap-x-2 bg-white rounded-md p-2 club-info-board mb-3"
            >
                <img
                    src="@/assets/images/play-now/icon-coin-01.webp"
                    class="w-[40px] h-[40px]"
                    alt=""
                />
                <div class="flex flex-col">
                    <div class="text-[#666666] font-black">遊戲幣餘額</div>
                    <NumberCounter
                        class="font-bold text-[#F16327]"
                        :end="officialProfile.amountPay"
                    />
                    <!-- Emoji Unicode -->
                    <span>&#x2B07;&#xFE0F;</span>
                    <NumberCounter
                        class="font-black text-[#F16327]"
                        :end="afterAmount.user"
                    />
                </div>
            </div>
            <div v-else>
                <div
                    class="flex gap-1 items-center club-info-board bg-white mt-2"
                >
                    <div class="relative w-[15%]">
                        <img
                            class="w-[40px] h-[40px] rounded-full"
                            :src="
                                getAvatar(memberInfo.user_id, memberInfo.avatar)
                            "
                            alt=""
                        />
                        <img
                            :src="userAvatarFrame"
                            alt="公會圖片外框"
                            class="w-[40px] h-[40px] rounded-full absolute top-0 left-0 z-1"
                        />
                    </div>
                    <div class="flex justify-between items-center w-[85%]">
                        <div class="flex-col">
                            <span class="text-left text-[#333333] w-fit mb-1">
                                {{ memberInfo.nickname }}
                            </span>
                            <div class="flex gap-2 items-center">
                                <div
                                    class="text-[#333333] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-2 rounded text-sm"
                                >
                                    vip
                                    {{ memberInfo.vip }}
                                </div>
                                <div
                                    class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                >
                                    <div
                                        v-if="memberInfo.is_online"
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
                        <div>
                            <p class="text-[#CA3045]">分配目標</p>
                        </div>
                    </div>
                </div>
            </div>
            <div
                class="flex items-center gap-x-2 bg-white rounded-md p-2 club-info-board"
            >
                <img
                    class="w-[40px] h-[40px]"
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
