<script setup>
import { give, info } from '@/api/gift';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';
import { setSeconds } from 'date-fns';
import { ChevronDown, ChevronUp } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, defineAsyncComponent, onMounted, reactive, ref } from 'vue';

const props = defineProps({
    navigateToPage: Function,
    pageData: Object || null
});

const emit = defineEmits(['openPopupMidair', 'close', 'refreshCoin']);
const { showReminder } = useReminderPopup();
const uStore = useUserInfoStore();
const friendStore = useFriendStore();
const { getFriendList } = friendStore;
const { approvedOnlyFriendList } = storeToRefs(friendStore);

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
const isShowGiftPwd = ref(false);
const reciver = ref(null);
const giftAmount = ref(0);
const giftPassword = ref('');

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

const isEnabledSendGift = computed(() => uStore.officialProfile.vip >= 2);
const isBindPhone = computed(
    () => uStore.officialProfile.vip >= 1 && uStore.officialProfile.phone !== ''
);

const openGiftDescription = () => {
    setSound(normalBtnSound, isSoundsOpen);
    emit(
        'openPopupMidair',
        '贈禮說明',
        defineAsyncComponent(() => import('./GiftDescription.vue')),
        null
    );
};

// 贈禮密碼設定
const openGiftPwdView = () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (uStore.officialProfile.giftStatus === constant.GiftStatus.enabled) {
        // 有設定過贈禮密碼
        openResetGiftPassword();
    } else {
        // 沒有設定過贈禮密碼
        openSetGiftPassword();
    }
};

// 重設贈禮密碼
const openResetGiftPassword = () => {
    emit(
        'openPopupMidair',
        ['贈禮密碼設定', '忘記密碼', '關閉密碼'],
        defineAsyncComponent(() => import('./ResetGiftPassword.vue')),
        null
    );
};

// 設定贈禮密碼
const openSetGiftPassword = () => {
    emit(
        'openPopupMidair',
        '設定贈禮密碼',
        defineAsyncComponent(() => import('./SetGiftPassword.vue')),
        { navigateToPage: props.navigateToPage }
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

const openGiftPwdPopup = async () => {
    setSound(normalBtnSound, isSoundsOpen);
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

    if (!reciver.value) {
        await showReminder('請選擇收禮玩家');
        return false;
    }
    isShowGiftPwd.value = true;
};

const handleSelectFriend = (friend) => {
    reciver.value = friend;
    isShowFriendList.value = false;
};

const handleInput = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    giftAmount.value = value;
};

const validSendGift = async () => {
    if (!giftPassword.value) {
        await showReminder('請輸入贈禮密碼');
        return false;
    }

    if (
        giftAmount.value > sendGiftInfo.giftAmountLimit &&
        sendGiftInfo.giftAmountLimit !== -1
    ) {
        await showReminder(
            '贈送的寶幣數量大於今日可贈禮的寶幣剩餘額度，請重新輸入'
        ).then(() => {
            isShowGiftPwd.value = false;
        });
        return false;
    }

    if (
        giftAmount.value > sendGiftInfo.giftAmountLimit &&
        sendGiftInfo.giftAmountLimit !== -1
    ) {
        await showReminder('贈禮分數不可大於每日贈禮餘額').then(() => {
            isShowGiftPwd.value = false;
        });
        return false;
    }

    return true;
};

const send = async () => {
    const isValid = await validSendGift();
    if (!isValid) {
        return;
    }

    try {
        isShowGiftPwd.value = false;
        showLoading();
        const result = await give({
            amount_pay: giftAmount.value * 1,
            nickname: reciver.value.friend_nickname,
            password: giftPassword.value
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('贈禮成功！').then(async () => {
                await uStore.updateCoin();
                await getInfo();
            });
        }
    } catch (error) {
        console.error(error);
    } finally {
        hideLoading();
    }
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

const closeSendGiftPasswordPopup = () => {
    isShowGiftPwd.value = false;
    giftPassword.value = '';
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
        class="gift-info-board w-full mx-auto text-[#7D523D] font-medium text-[14px] flex flex-col gap-1 overflow-auto pb-22 py-2 px-3"
        @click="
            () => {
                if (isShowFriendList) setSound(closeSound, isSoundsOpen);
                isShowFriendList = false;
            }
        "
    >
        <div class="element">
            <div>收禮玩家暱稱：</div>
            <div
                v-if="
                    approvedOnlyFriendList && approvedOnlyFriendList.length > 0
                "
                class="relative p-1 rounded-md flex items-center cursor-pointer bg-white outline outline-1 outline-[#C59D87]"
                @click.stop="
                    () => {
                        setSound(normalBtnSound, isSoundsOpen);
                        isShowFriendList = !isShowFriendList;
                    }
                "
            >
                <span class="text-[#7D523D] flex-1">
                    {{ !reciver ? '請選擇好友' : reciver.friend_nickname }}
                </span>
                <ChevronDown
                    v-show="!isShowFriendList"
                    class="w-6 h-6 text-[#B48069]"
                />
                <ChevronUp
                    v-show="isShowFriendList"
                    class="w-6 h-6 text-[#B48069]"
                />

                <div>
                    <ul
                        v-show="isShowFriendList"
                        class="absolute left-1/2 top-full -translate-x-1/2 flex flex-col w-full rounded-md overflow-hidden border-[#C59D87]"
                        style="border: 1px solid #c59d87"
                    >
                        <li
                            v-for="f in approvedOnlyFriendList"
                            :key="f.user_seq_id"
                            class="bg-white text-[#333333] w-full cursor-pointer py-2 border-[#C59D87] hover:bg-[#E5D5CB]"
                            @click.stop="handleSelectFriend(f)"
                        >
                            {{ f.friend_nickname }}
                        </li>
                    </ul>
                </div>
            </div>
            <div v-else>目前沒有好友</div>
        </div>
        <div
            class="flex-wrap flex gap-y-2 justify-center whitespace-nowrap items-center"
            style="margin-bottom: 0"
        >
            <div class="w-[35%] shrink-0 text-start">贈禮分數：</div>
            <div class="flex flex-col items-start w-[65%]">
                <input
                    type="text"
                    class="w-full min-w-0 flex-1"
                    v-model.trim="formattedGiftAmount"
                    :max="sendGiftInfo.giftAmountLimit"
                    :min="sendGiftInfo.baseGiftAmount"
                    :disabled="!isEnabledSendGift"
                    @input="handleInput"
                />
            </div>
            <div class="text-[#DC723E] ml-[50px] min-[400px]:ml-3 shrink-0">
                贈禮手續費：
                {{ formatWithCommas(giftAmountFee, 2) }}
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
        <div
            class="w-full flex justify-center mt-2 gap-x-2 min-[400px]:gap-x-5"
        >
            <GenericBtn
                :size="'mini'"
                :color="'blue'"
                :text="'贈禮說明'"
                :btn-fn="openGiftDescription"
                :is-border-exist="true"
            />
            <GenericBtn
                :size="'mini'"
                :color="'purple'"
                :text="'贈禮密碼'"
                :btn-fn="openGiftPwdView"
                :is-border-exist="true"
            />
            <GenericBtn
                :size="'mini'"
                :color="'newLightGreen'"
                :text="'贈禮'"
                :btn-fn="openGiftPwdPopup"
                :is-border-exist="true"
            />
        </div>
    </div>
    <BasePopup
        v-model="isShowGiftPwd"
        title="請輸入贈禮密碼"
        @close="closeSendGiftPasswordPopup"
    >
        <template #content>
            <form class="flex justify-center items-center px-10 my-4">
                <input
                    type="text"
                    id="username"
                    name="username"
                    autocomplete="username"
                    aria-hidden="true"
                    class="hidden"
                />
                <input
                    type="password"
                    v-model="giftPassword"
                    autocomplete="new-password"
                    placeholder="請輸入贈禮密碼"
                    maxlength="8"
                    minlength="4"
                />
            </form>
        </template>
        <template #footer>
            <div class="flex justify-center items-center my-4">
                <GenericBtn
                    :color="'newLightGreen'"
                    size="mini"
                    :btn-fn="send"
                    :is-border-exist="true"
                />
            </div>
        </template>
    </BasePopup>
</template>

<style scoped>
.gift-info-board {
    max-height: calc(100vh - 245px);
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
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
    background-color: #fff;
    border-radius: 5px;
    padding: 5px 10px;
    color: #7d523d;
    width: 100%;
    outline: 1px solid #c59d87;
    text-align: center;
    &::placeholder {
        color: #7d523d;
    }
}

.element {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    /* 第一個div靠左 */
    & > div:nth-child(1) {
        flex: 1 1 20%;
        text-align: left;
    }
    /* 第二個div（底下沒有子物件的話）直接做成框 */
    & > div:nth-child(2):not(:has(*)) {
        background-color: #fff;
        border-radius: 5px;
        padding: 5px 10px;
        border: 1px solid #c59d87;
    }
    /* 第二個div */
    & > div:nth-child(2) {
        flex: 1 1 50%;
        justify-items: center;
    }
}
</style>
