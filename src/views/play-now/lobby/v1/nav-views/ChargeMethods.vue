<script setup>
import { ref, onMounted } from 'vue';
import { deposit } from '@/api/v1/member/charge/deposit';
import Divider from '../../nav-views/charge/components/Divider.vue';
import ChargeType from '@/views/play-now/lobby/nav-views/charge/components/ChargeType.vue';
import { gashItemList } from '@/api/v1/data/gashItem';

const props = defineProps({
    openPopup: Function,
    setReturnable: Function,
    navigateToPage: Function,
    topup: {
        type: Object,
        default: () => ({
            coin: 0,
            cash: 0
        })
    }
});

const showConfirm = ref(false);
const showSelections = ref(false);
const goToChargeMobile = () => {
    console.log('goToChargeMobile');
    /* props.navigateToPage({
        content: defineAsyncComponent(
            () => import('./charge/sub-view/ChargeMobile.vue')
        ),
        title: '行動支付'
    });
    props.setReturnable(true);*/
};

const goToChargeCreditCard = () => {
    console.log('goToChargeCreditCard');
    /*
    props.navigateToPage({
        content: defineAsyncComponent(
            () => import('./charge/sub-view/ChargeCreditCard.vue')
        ),
        title: '信用卡'
    });
    props.setReturnable(true);*/
};

const goToChargeAtm = () => {
    console.log('goToChargeAtm');
    /*
    props.navigateToPage({
        content: defineAsyncComponent(
            () => import('./charge/sub-view/ChargeAtm.vue')
        ),
        title: '銀行轉帳'
    });
    props.setReturnable(true);*/
};

const goToChargeBill = () => {
    console.log('goToChargeBill');
    /*
    props.navigateToPage({
        content: defineAsyncComponent(
            () => import('./charge/sub-view/ChargeBill.vue')
        ),
        title: '電信支付'
    });
    props.setReturnable(true);*/
};

const goToChargeGash = () => {
    console.log('goToChargeGash');
    /*
    props.navigateToPage({
        content: defineAsyncComponent(
            () => import('./charge/sub-view/ChargeGash.vue')
        ),
        title: 'GASH序號儲值'
    });
    props.setReturnable(true);*/
};

// 取得儲值金額的付款方式
const paymentData = ref([]);
const getChargeMethodsData = () => {
    try {
        const handleCash = props.topup.cash;
        const paymentDetail = gashItemList.find(
            (item) => item.type === handleCash
        );

        paymentData.value = paymentDetail;
    } catch (err) {
        console.error(err);
    }
};

/**
 * 依payment way去做不同的付款
 * gash -> 橘子
 * credit -> 信用卡
 * bank -> 銀行轉帳
 * line -> linepay
 * changwa -> 中華
 * fet -> 遠傳
 * twm -> 台灣大哥大
 */
const handlePayment = (payment) => {
    switch (payment.way) {
        case 'gash':
            handleDeposit(payment);
            break;
        // TODO 其它付款
        default:
            return;
    }
};

const decodeBase64 = (base64String) => {
    try {
        if (!base64String) {
            // console.log('base64String 是空的');

            return null;
        }
        // console.log('解碼前的值:', base64String);
        // console.log('長度:', base64String.length);
        return window.atob(base64String);
    } catch (error) {
        console.error('Base64 解碼錯誤:', error);
        console.error('問題字串:', base64String);
        return null;
    }
};

const handleDeposit = async (payment) => {
    try {
        const { code } = payment;
        const response = await deposit(code);
        //todo vip才可以儲值
        if (response.data.status === 'ok') {
            let my_form = document.createElement('FORM');
            my_form.name = 'myForm';
            my_form.method = 'POST';
            my_form.action = decodeBase64(response.data.url);

            let my_tb = document.createElement('INPUT');
            my_tb.type = 'HIDDEN';
            my_tb.name = 'data';
            my_tb.value = response.data.data;
            my_form.appendChild(my_tb);
            document.body.appendChild(my_form);
            my_form.submit();
        }
    } catch (error) {
        console.error('Feching API error: ', error);
    }
};

onMounted(() => {
    getChargeMethodsData();
});

// 前端測試用，實際由後端直接導向成功/失敗頁面
// const chargeConnect = (paymentType) => {
//     // 暫時模擬 API 回應後的導向
//     if (paymentType === 'serial') {
//         window.location.href = '/play-now/charge/success';
//     } else if (paymentType === 'mobile') {
//         window.location.href = '/play-now/charge/fail';
//     }
// };
/*
const SuccessComponent = defineAsyncComponent(
    () => import('./charge/components/Success.vue')
);
const FailComponent = defineAsyncComponent(
    () => import('./charge/components/Fail.vue')
);*/
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content">
            <Divider :text="'儲值方式'" />
            <div class="flex flex-wrap gap-4 px-8">
                <ChargeType
                    v-for="(payment, index) in paymentData.item"
                    :key="`methodIndex__${index}`"
                    :src="payment.image"
                    :text="payment.name"
                    class="element hover:text-deepPurple"
                    @click="handlePayment(payment)"
                />
            </div>
            <!-- <div class="m-auto w-[80%] flex justify-center flex-wrap gap-4">
                <div class="w-full flex justify-start flex-row gap-6">
                    <ChargeType
                        :class="'element'"
                        :src="gash"
                        :text="'序號儲值'"
                        :btnFn="goToChargeGash"
                    />
                    <ChargeType
                        :class="'element'"
                        :src="credicard"
                        :text="'信用卡'"
                        :btnFn="goToChargeCreditCard"
                    />
                </div>
                <div class="w-full flex justify-start flex-row gap-6">
                    <ChargeType
                        :class="'element'"
                        :src="lineplay"
                        :text="'行動支付'"
                        :btnFn="goToChargeBill"
                    />
                    <ChargeType
                        :class="'element'"
                        :src="atm"
                        :text="'銀行轉帳'"
                        :btnFn="goToChargeAtm"
                    />
                </div>
                <div class="w-full flex justify-start flex-row gap-6">
                    <ChargeType
                        :class="'element'"
                        :src="chunghwa"
                        :text="'中華手機'"
                        :btnFn="goToChargeMobile"
                    />
                    <ChargeType
                        :class="'element'"
                        :src="farEasTone"
                        :text="'遠傳手機'"
                        :btnFn="goToChargeBill"
                    />
                </div>
                <div class="w-full flex justify-start flex-row gap-6">
                    <ChargeType
                        :class="'element'"
                        :src="taiwanmobile"
                        :text="'台哥大手機'"
                        :btnFn="goToChargeBill"
                    />
                </div>
            </div> -->
            <!-- <CurrentCoin /> -->
        </div>
    </div>
</template>

<style scoped>
.element {
    width: 47%;
}
.shadow-button {
    box-shadow: inset 0px -5px 5px rgba(0, 0, 0, 0.32);
}
.promote {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: calc(100% - 5px);
        height: calc(100% - 5px);
        border: 1px solid #9cb4ff;
        border-radius: 1000px;
    }
}

.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 5px 0 32px 0;

    .content {
        width: 100%;
        height: calc(100% - 100px);
        padding-bottom: 50px;
        overflow-y: auto;

        /* 隱藏滾動條 */
        &::-webkit-scrollbar {
            display: none;
        }
        -ms-overflow-style: none; /* IE and Edge */
        scrollbar-width: none; /* Firefox */
    }
}
</style>
