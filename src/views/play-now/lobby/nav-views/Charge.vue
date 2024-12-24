<script setup>
import { ref, defineAsyncComponent } from 'vue';
import SquareBtn from '@/components/data-entry/buttons/SquareBtn';
import Divider from './charge/Divider.vue';

import gash from '@/assets/images/play-now/store/store-payment-gash.png';
import telecom from '@/assets/images/play-now/store/store-payment-tele.png';
import linepay from '@/assets/images/play-now/store/store-payment-linepay.png';

import gashlogo from '@/assets/images/play-now/store/store-payment-gash-logo.png';

import iconMobile from '@/assets/images/play-now/store/icon-mobile.png';
import iconPaper from '@/assets/images/play-now/store/icon-paper.png';
import iconBank from '@/assets/images/play-now/store/icon-store-bank.png';
import iconCard from '@/assets/images/play-now/store/icon-store-card.png';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import {
    ArrowRightIcon,
    ChevronRight,
    ChevronRightIcon,
    Share2
} from 'lucide-vue-next';

const chargeConnect = (paymentType) => {
    console.log('待串接後端 api, call back 後回到成功頁或失敗頁');

    // 模擬 API 回應
    if (paymentType === 'serial') {
        window.location.href = '/play-now/charge/success';
    } else if (paymentType === 'mobile') {
        window.location.href = '/play-now/charge/fail';
    }
};

const SuccessComponent = defineAsyncComponent(
    () => import('./charge/Success.vue')
);
const FailComponent = defineAsyncComponent(() => import('./charge/Fail.vue'));
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content">
            <div
                class="flex flex-row place-content-center justify-center w-[90%] m-auto gap-1 text-[14px]"
            >
                <div
                    class="promote w-[180px] bg-[#cde8fb] font-bold text-[#567af4] flex justify-end p-1 place-content-center rounded-full items-center gap-2"
                >
                    儲值優惠券
                    <span
                        class="shadow-button inline-block bg-[#ffffff] p-1 font-extrabold rounded-full px-2 text-[#773c48]"
                    >
                        儲值優惠
                        <ChevronRightIcon
                            :class="'inline -ml-2 mb-[4px] -mr-2'"
                        />
                    </span>
                </div>
                <div class="w-[130px] flex justify-center">
                    <GenericBtn
                        :size="'mini'"
                        :class="'w-[100px]'"
                        :text="'儲值推薦'"
                        :icon="Share2"
                        :color="'gold'"
                    />
                </div>
            </div>
            <Divider :text="'快速儲值'" />
            <div class="flex justify-center flex-wrap gap-2">
                <SquareBtn
                    :image="gash"
                    :coinAmount="'5,000'"
                    :cashAmount="'$50'"
                    :btnFn="() => chargeConnect('serial')"
                />
                <SquareBtn
                    :image="telecom"
                    :coinAmount="'10,000'"
                    :cashAmount="'$100'"
                    :btnFn="() => chargeConnect('mobile')"
                />
                <SquareBtn
                    :image="linepay"
                    :coinAmount="'15,300'"
                    :cashAmount="'$150'"
                    :btnFn="() => chargeConnect('mobile')"
                />
                <SquareBtn
                    :image="gash"
                    :coinAmount="'15,200'"
                    :cashAmount="'$150'"
                    :btnFn="() => chargeConnect('mobile')"
                />
                <SquareBtn
                    :image="linepay"
                    :coinAmount="'30,900'"
                    :cashAmount="'$300'"
                    :btnFn="() => chargeConnect('mobile')"
                />
                <SquareBtn
                    :image="linepay"
                    :coinAmount="'10,500'"
                    :cashAmount="'$1000'"
                    :btnFn="() => chargeConnect('mobile')"
                />
            </div>
            <Divider :text="'一般儲值'" :color="'#f5b353'" />
            <div class="flex mx-auto w-[90%] flex-wrap gap-3 justify-center">
                <div class="flex-1 w-full flex flex-row gap-2 justify-between">
                    <SquareBtn
                        :class="'pt-4 pb-4'"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="gashlogo"
                        :coinAmount="'序號儲值'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                    <SquareBtn
                        :class="'pt-4 pb-4'"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="gashlogo"
                        :coinAmount="'線上轉點'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                    <SquareBtn
                        :class="'pt-4 pb-4'"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="gashlogo"
                        :coinAmount="'免費扣抵'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                </div>
                <div class="flex-1 w-full flex flex-row gap-2 justify-center">
                    <SquareBtn
                        :class="'flex-1'"
                        :style="{ paddingLeft: '0', paddingRight: '0' }"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="iconPaper"
                        :coinAmount="'電信帳單'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                    <SquareBtn
                        :class="'flex-1'"
                        :style="{ paddingLeft: '0', paddingRight: '0' }"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="iconMobile"
                        :coinAmount="'行動支付'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                    <SquareBtn
                        :class="'flex-1'"
                        :style="{ paddingLeft: '0', paddingRight: '0' }"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="iconBank"
                        :coinAmount="'銀行轉帳'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                    <SquareBtn
                        :class="'flex-1'"
                        :style="{ paddingLeft: '0', paddingRight: '0' }"
                        :hideDivider="true"
                        :hideButton="true"
                        :hideCoin="true"
                        :image="iconCard"
                        :coinAmount="'信用卡'"
                        :btnFn="() => chargeConnect('mobile')"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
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
        height: 100%;
    }
}
</style>
