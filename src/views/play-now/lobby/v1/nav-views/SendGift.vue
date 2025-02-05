<script setup>
import { ref, defineAsyncComponent, onMounted, reactive } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { give, info } from '@/api/v1/gift';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { showReminder } from '@/components/popup/popupService';
import { formatWithCommas } from '@/utils/common';

const props = defineProps({
    navigateToPage: Function,
    pageData: Object || null
});

const emit = defineEmits(['openPopupMidair', 'close']);
const uStore = useUserInfoStore();

const sendGiftInfo = reactive({
    fee: 0,
    amount: 0,
    giftAmountLimit: 0,
    todayCount: 0,
    todayLimit: 0,
    blockAmount: 0
});

const openGiftDescription = () => {
    emit(
        'openPopupMidair',
        '贈禮說明',
        defineAsyncComponent(() => import('./GiftDescription.vue')),
        null
    );
};

// 贈禮密碼設定
const openGiftPwdView = () => {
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

// 第一次設定贈禮密碼
const openSetGiftPassword = () => {
    emit(
        'openPopupMidair',
        '設定贈禮密碼',
        defineAsyncComponent(() => import('./SetGiftPassword.vue')),
        {
            navigateToPage: props.navigateToPage
        }
    );
};

// 贈禮 未完成
const send = async () => {
    console.log('send gift');

    // try {
    //     const result = await give({
    //         amount_apy: sendPoint.value * 1,
    //         receiver_id: sendTarget.value
    //     });

    //     console.log(result);
    // } catch (error) {
    //     console.error('Fetching API Error: ', error);
    // }
};

const getInfo = async () => {
    try {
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
    } catch (err) {
        console.error(err);
    }
};

onMounted(async () => {
    await getInfo();
});
</script>

<template>
    <div class="w-full h-full text-white text-[13px] flex flex-col gap-1">
        <div class="element">
            <div>收禮玩家暱稱：</div>
            <input placeholder="別的玩家暱稱" />
        </div>
        <div class="element">
            <div class="mb-5">贈禮分數：</div>
            <div class="flex flex-col place-items-start">
                <input placeholder="" />
                <div class="text-[#ec8a0c]">
                    贈禮手續費：{{ sendGiftInfo.fee }} %
                </div>
            </div>
        </div>
        <div class="element">
            <div>持有分數總數：</div>
            <div>{{ formatWithCommas(sendGiftInfo.amount, 0) }}</div>
        </div>
        <div class="element">
            <div>可贈分數總數：</div>
            <div>{{ formatWithCommas(sendGiftInfo.giftAmountLimit, 0) }}</div>
        </div>
        <div class="element">
            <div>凍結分數總數：</div>
            <div>{{ formatWithCommas(sendGiftInfo.blockAmount, 0) }}</div>
        </div>
        <div class="element">
            <div>今日贈禮次數：</div>
            <div>{{ sendGiftInfo.todayCount }}</div>
        </div>
        <div class="element">
            <div>今日贈禮額度：</div>
            <div>{{ formatWithCommas(sendGiftInfo.todayLimit, 0) }}</div>
        </div>
        <div class="flex w-full px-8 justify-between mt-2">
            <GenericBtn
                :size="'mini'"
                :color="'blue'"
                :text="'贈禮說明'"
                :btn-fn="openGiftDescription"
            />
            <GenericBtn
                :size="'mini'"
                :color="'purple'"
                :text="'贈禮密碼'"
                :btn-fn="openGiftPwdView"
            />
            <GenericBtn
                :size="'mini'"
                :color="'green'"
                :text="'贈禮'"
                :btn-fn="send"
            />
        </div>
    </div>
</template>

<style scoped>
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
    padding-left: 30px;
    padding-right: 30px;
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
