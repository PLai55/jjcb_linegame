<script setup>
import { info } from '@/api/gift';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { showReminder } from '@/components/play-now/popup/popupService';
import { usePoup } from '@/composables/usePopup';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { ChevronDown } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, defineAsyncComponent, onMounted, reactive, ref } from 'vue';
import ConfirmSendGiftPopup from '../popup/ConfirmSendGiftPopup.vue';

const props = defineProps({
    navigateToPage: Function,
    pageData: Object || null
});

const emit = defineEmits(['openPopupMidair', 'close', 'refreshCoin']);
const uStore = useUserInfoStore();
const friendStore = useFriendStore();
const { getFriendList } = friendStore;
const { approvedOnlyFriendList } = storeToRefs(friendStore);
const { open } = usePoup();

const sendGiftInfo = reactive({
    fee: 0,
    amount: 0,
    giftAmountLimit: 0,
    todayCount: 0,
    todayLimit: 0,
    blockAmount: 0,
    baseGiftAmount: 0,
    rechargeAmountLimit: 0,
    rechargeExpireDate: '-'
});

const isShowFriendList = ref(false);
const receiver = ref('');
const giftAmount = ref(0);

const formattedGiftAmount = computed({
    get() {
        return giftAmount.value ? formatWithCommas(giftAmount.value, 0) : '';
    },
    set(value) {
        const numericValue = value.replace(/[^0-9]/g, '');
        giftAmount.value = numericValue;
    }
});

const sendGiftTotalAmount = computed(() => {
    const baseKeepAmount = 100000;
    const total =
        sendGiftInfo.amount -
        baseKeepAmount -
        sendGiftInfo.blockAmount -
        sendGiftInfo.rechargeAmountLimit -
        sendGiftInfo.todayLimit;
    return total < 0 ? 0 : total;
});

const giftAmountFee = computed(() => {
    return giftAmount.value * (sendGiftInfo.fee / 100);
});

const isEnabledSendGift = computed(
    () => uStore.officialProfile.vip >= 2 && uStore.officialProfile.phone !== ''
);

const isBindPhone = computed(
    () => uStore.officialProfile.vip >= 1 && uStore.officialProfile.phone !== ''
);

const openGiftDescription = () => {
    emit(
        'openPopupMidair',
        '贈禮說明',
        defineAsyncComponent(() => import('./GiftDescription.vue')),
        null
    );
};

const openVipInfo = () => {
    emit(
        'openPopupMidair',
        'VIP',
        defineAsyncComponent(
            () => import('@/components/play-now/vip/VipInfo.vue')
        ),
        null
    );
};

const handleSelectFriend = (friend) => {
    receiver.value = friend.friend_nickname;
    isShowFriendList.value = false;
};

const handleInput = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    giftAmount.value = value;
};

const validSendGift = async () => {
    if (!isBindPhone.value) {
        await showReminder('尚未完成手機驗證，請先完成手機驗證').then(() => {
            props.navigateToPage({
                content: defineAsyncComponent(
                    () => import('@/components/play-now/mine/Mine.vue')
                )
            });
        });
        return false;
    }

    if (!isEnabledSendGift.value) {
        await showReminder('VIP等級不足，無法使用該功能').then(() => {
            openVipInfo();
        });
        return;
    }

    if (uStore.officialProfile.giftStatus !== constant.GiftStatus.enabled) {
        await showReminder('請先設定贈禮密碼').then(() => {
            openSetGiftPassword();
        });
        return;
    }

    if (giftAmount.value < sendGiftInfo.baseGiftAmount) {
        await showReminder('最低贈禮分數為20,000寶幣，請重新輸入');
        return false;
    }

    if (
        sendGiftInfo.giftAmountLimit === 0 ||
        (sendGiftInfo.giftAmountLimit < sendGiftInfo.baseGiftAmount &&
            sendGiftInfo.giftAmountLimit !== -1)
    ) {
        await showReminder('當日可贈寶幣額度已達上限，請於明日重置後進行贈禮');
        return false;
    }

    if (!receiver.value) {
        await showReminder('請選擇收禮玩家');
        return false;
    }

    return true;
};

const confirmSendGift = async () => {
    const isValid = await validSendGift();
    if (!isValid) {
        return;
    }

    open(ConfirmSendGiftPopup, {
        sendInfo: {
            receiver: receiver.value,
            giftAmount: giftAmount.value,
            fee: giftAmountFee.value
        },
        onRefresh: async () => {
            await getInfo();
            await uStore.updateCoin();
        }
    });
};

const getInfo = async () => {
    try {
        showLoading();
        const result = await info();

        const { code, data } = result.data;
        if (code !== constant.ResponseCode.Success) {
            showReminder(`${constant.ErrorCodeMessage[code]}`);
            return;
        }

        sendGiftInfo.fee = data.fee_percent * 100;
        sendGiftInfo.amount = data.amount_pay;
        sendGiftInfo.giftAmountLimit = data.gift_amount_limit;
        sendGiftInfo.todayCount = data.gift_count_today;
        sendGiftInfo.todayLimit = data.gift_limit_today;
        sendGiftInfo.blockAmount = data.blocked_amount_limit;
        sendGiftInfo.baseGiftAmount = data.base_gift_limit;
        sendGiftInfo.rechargeAmountLimit = data.recharge_amount_limit;
        sendGiftInfo.rechargeExpireDate = data.recharge_expiration_date;

        giftAmount.value = data.base_gift_limit;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getFriendList();
    if (isEnabledSendGift.value) {
        await getInfo();
    }

    if (props?.pageData?.sender_name) {
        reciver.value = props.pageData;
    }
});
</script>

<template>
    <div
        class="w-full mx-auto h-70dvh text-white text-[13px] flex flex-col gap-1 overflow-y-scroll pb-24"
        @click="isShowFriendList = false"
    >
        <div class="element">
            <div>收禮玩家暱稱：</div>
            <div
                v-if="
                    approvedOnlyFriendList && approvedOnlyFriendList.length > 0
                "
                class="relative p-2 rounded-md flex items-center cursor-pointer bg-chocolateWine outline outline-1 outline-rosewood"
                @click.stop="isShowFriendList = !isShowFriendList"
            >
                <span class="text-gray-300 flex-1">
                    {{ !receiver ? '請選擇好友' : receiver }}
                </span>
                <ChevronDown
                    class="w-6 h-6 transition"
                    :class="{ 'rotate-180': isShowFriendList }"
                />

                <div>
                    <ul
                        v-show="isShowFriendList"
                        class="absolute left-1/2 top-full -translate-x-1/2 flex flex-col w-full rounded-md overflow-hidden outline-1 outline-rosewood"
                        style="outline: 1px solid #80496a"
                    >
                        <li
                            v-for="f in approvedOnlyFriendList"
                            :key="f.user_seq_id"
                            class="bg-gray-300 text-coffee w-full cursor-pointer py-2 border-b border-b-gray-500 hover:bg-coffee hover:text-white"
                            @click.stop="handleSelectFriend(f)"
                        >
                            {{ f.friend_nickname }}
                        </li>
                    </ul>
                </div>
            </div>
            <div v-else>目前沒有好友</div>
        </div>
        <div class="element">
            <div class="mb-5">贈禮分數：</div>
            <div class="flex flex-col items-start">
                <input
                    type="text"
                    v-model.trim="formattedGiftAmount"
                    :max="sendGiftInfo.giftAmountLimit"
                    :min="sendGiftInfo.baseGiftAmount"
                    :disabled="!isEnabledSendGift"
                    @input="handleInput"
                />
                <div class="text-[#ec8a0c]">
                    贈禮手續費：
                    {{ formatWithCommas(giftAmountFee, 2) }}
                </div>
            </div>
        </div>
        <div class="element">
            <div>可贈禮總分數：</div>
            <div>{{ formatWithCommas(sendGiftTotalAmount, 2) }}</div>
        </div>
        <div class="element">
            <div>每日贈禮餘額：</div>
            <div>
                {{
                    sendGiftInfo.giftAmountLimit === -1
                        ? '無上限'
                        : formatWithCommas(sendGiftInfo.giftAmountLimit, 2)
                }}
            </div>
        </div>
        <div class="element">
            <div>保留分數總數：</div>
            <div>{{ formatWithCommas(sendGiftInfo.blockAmount, 2) }}</div>
        </div>
        <div class="element">
            <div>儲值鎖定分數：</div>
            <div>
                {{ formatWithCommas(sendGiftInfo.rechargeAmountLimit, 2) }}
            </div>
        </div>
        <div class="element">
            <div>最後鎖定時間：</div>
            <div>{{ sendGiftInfo.rechargeExpireDate }}</div>
        </div>
        <div class="element">
            <div>今日贈禮次數：</div>
            <div>{{ sendGiftInfo.todayCount }}</div>
        </div>
        <div class="element">
            <div>不可贈保底金：</div>
            <div>100,000.00</div>
        </div>
        <div class="w-full flex justify-around mt-2 gap-x-1">
            <GenericBtn
                :size="'mini'"
                :color="'blue'"
                :text="'贈禮說明'"
                :btn-fn="openGiftDescription"
            />
            <GenericBtn
                :size="'mini'"
                :color="'green'"
                :text="'贈禮'"
                :btn-fn="confirmSendGift"
            />
        </div>
    </div>
</template>

<style scoped>
::-webkit-scrollbar {
    display: none;
}
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}

input {
    flex: 1 1 60%;
    background-color: #522b33;
    border-radius: 5px;
    padding: 10px 20px;
    color: #fff;
    width: 100%;
    outline: 1px solid #80496a;
    text-align: center;
    &::placeholder {
        color: #a87286;
    }
}

.element {
    display: flex;
    align-items: center;
    /* 第一個div靠左 */
    & > div:nth-child(1) {
        flex: 1 1 20%;
        text-align: left;
    }
    /* 第二個div（底下沒有子物件的話）直接做成框 */
    & > div:nth-child(2):not(:has(*)) {
        background-color: #522b33;
        border-radius: 5px;
        padding: 10px 20px;
    }
    /* 第二個div */
    & > div:nth-child(2) {
        flex: 1 1 60%;
    }
}
</style>
