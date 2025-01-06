<script setup>
import { ref, defineAsyncComponent, onMounted } from 'vue';
import CurrentCoin from '../charge/components/CurrentCoin.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { giftInfo } from '@/api/member/gift/giftInfo';
import { useAuthStore } from '@/stores/useAuthStore';
import { requestSendGift } from '@/api/member/gift/requestSendGift';

const authStore = useAuthStore();
const token = authStore.token;

const emit = defineEmits(['openPopupMidair', 'close']);

const sendTarget = defineModel('sendTarget');
const sendPoint = defineModel('sendPoint');

// 設置 Gift Info
// 從 API 取得自己的贈禮額度跟次數/跟密碼是否設定過,跟現有點數與凍結點數
const feePercent = ref(0);
const money = ref(0);
const vipLimitAmount = ref(0);
const lockMoney = ref(0);
const todayBonusTimes = ref(0);
const todayBonusAmount = ref(0);
const accountCanSendGift = ref(false); // 此帳號是否可以贈禮（0: 不可贈禮，需要先綁定手機號）
const accountHasGiftPassword = ref(false); // 此帳號是否有設定過贈禮密碼

const openGiftDescription = () => {
    emit(
        'openPopupMidair',
        '贈禮說明',
        defineAsyncComponent(() => import('./send-gift/GiftDescription.vue')),
        null
    );
};

// 贈禮密碼設定
const openGiftPwdView = () => {
    if (accountHasGiftPassword.value) {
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
        ['贈禮密碼設定', '變更密碼', '忘記密碼', '關閉密碼'],
        defineAsyncComponent(() => import('./send-gift/ResetGiftPassword.vue')),
        null
    );
};

// 第一次設定贈禮密碼
const openSetGiftPassword = () => {
    emit(
        'openPopupMidair',
        '設定贈禮密碼',
        defineAsyncComponent(() => import('./send-gift/SetGiftPassword.vue')),
        {
            accountCanSendGift: accountCanSendGift.value
        }
    );
};

const send = async () => {
    console.log('send gift', sendTarget, sendPoint);

    try {
        const response = await requestSendGift(
            sendTarget.value,
            sendPoint.value,
            token
        );
        console.log('requestSendGift API Response: ', response);

        if (response.status === 'ok') {
            emit(
                'openPopupMidair',
                null,
                defineAsyncComponent(
                    () => import('./send-gift/GiftPwdSuccess.vue')
                ),
                {
                    msg: '贈禮成功'
                }
            );
        } else {
            alert(response.msg);
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

const getGiftInfo = async () => {
    try {
        const response = await giftInfo(token);
        console.log('giftInfo API Response: ', response);

        if (response.status === 'ok') {
            feePercent.value = response.data.feePercent;
            money.value = response.data.money;
            vipLimitAmount.value = response.data.vipLimitAmount;
            lockMoney.value = response.data.lockMoney;
            todayBonusTimes.value = response.data.todayBonusTimes;
            todayBonusAmount.value = response.data.todayBonusAmount;
            if (response.data.canBonus === 1) {
                accountCanSendGift.value = true;
            }

            if (response.data.password === 1) {
                accountHasGiftPassword.value = true;
            }
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

onMounted(() => {
    getGiftInfo();
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px] flex flex-col gap-1"
    >
        <div class="element">
            <div>收禮玩家暱稱：</div>
            <input placeholder="別的玩家暱稱" v-model="sendTarget" />
        </div>
        <div class="element">
            <div class="mb-5">贈禮分數：</div>
            <div class="flex flex-col place-items-start">
                <input placeholder="" v-model="sendPoint" />
                <div class="text-[#ec8a0c]">贈禮手續費：{{ feePercent }} %</div>
            </div>
        </div>
        <div class="element">
            <div>持有分數總數：</div>
            <div>{{ money }}</div>
        </div>
        <div class="element">
            <div>可贈分數總數：</div>
            <div>{{ vipLimitAmount }}</div>
        </div>
        <div class="element">
            <div>凍結分數總數：</div>
            <div>{{ lockMoney }}</div>
        </div>
        <div class="element">
            <div>今日贈禮次數：</div>
            <div>{{ todayBonusTimes }}</div>
        </div>
        <div class="element">
            <div>今日贈禮額度：</div>
            <div>{{ todayBonusAmount }}</div>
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
                :disabled="!accountCanSendGift"
            />
        </div>
    </div>
    <CurrentCoin />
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
