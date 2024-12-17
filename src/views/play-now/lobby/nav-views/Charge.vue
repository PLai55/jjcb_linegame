<script setup>
import { ref, defineAsyncComponent } from 'vue';
import SquareBtn from '@/components/data-entry/buttons/SquareBtn';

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
            <h3>商城頁面(臨時)</h3>
            <div class="flex justify-center items-center flex-row mt-[24px]">
                <SquareBtn
                    :text="`序號儲值(test成功)`"
                    :btnFn="() => chargeConnect('serial')"
                />
                <SquareBtn
                    :text="`行動支付(test失敗)`"
                    :btnFn="() => chargeConnect('mobile')"
                    class="ml-[12px]"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .content {
        width: 100%;
        height: 100%;
    }
}
</style>
