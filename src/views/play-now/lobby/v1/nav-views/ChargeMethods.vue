<script setup>
import { ref, defineAsyncComponent } from 'vue';
import chunghwa from '@/assets/images/play-now/store/store-payment-chunghwa.png';
import gash from '@/assets/images/play-now/store/store-payment-gash-logo.png';
import atm from '@/assets/images/play-now/store/payment-atm.png';
import bill from '@/assets/images/play-now/store/payment-bill.png';
import credicard from '@/assets/images/play-now/store/payment-creditcard.png';
import mobile from '@/assets/images/play-now/store/payment-mobile.png';
import taiwanmobile from '@/assets/images/play-now/store/store-payment-tai.png';
import farEasTone from '@/assets/images/play-now/store/store-payment-fet.png';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import lineplay from '@/assets/images/play-now/store/store-payment-linepay.png';
import ChargeType from '@/views/play-now/lobby/nav-views/charge/components/ChargeType.vue';
const props = defineProps({
    openPopup: Function,
    setReturnable: Function,
    navigateToPage: Function,
    topup: {
        type: Object,
        default: {
            coin: 0,
            cash: 0
        }
    }
});

const showConfirm = ref(false);
const showSelections = ref(false);
console.log(props.topup);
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
            {{ props.topup }}
            <div class="m-auto w-[80%] flex justify-center flex-wrap gap-4">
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
            </div>
            <CurrentCoin />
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
