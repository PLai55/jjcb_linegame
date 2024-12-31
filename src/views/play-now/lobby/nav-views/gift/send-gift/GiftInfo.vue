<script setup>
import InputSideLabel from '@/components/data-entry/InputSideLabel.vue';
import { ref } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const props = defineProps({
    openPopupMidair: Function
});

const fee = ref('123,456,789');
const currentPoint = ref('123,456,789,321.10');
const giftablePoint = ref('123,456,789,321.10');
const frozenPoint = ref('123,456,789,321.10');
const giftTimes = ref('0/0無限制');
const giftQuota = ref('123,456,789,321.10');
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px]"
    >
        <ul class="flex flex-col text-left gap-2 px-5 pl-10 list-decimal">
            <li>需完成手機綁定才可使用收禮與贈禮功能。</li>
            <li>每日贈禮額度於凌晨 00 : 00 : 00 重置。</li>
            <li>單筆贈禮最低數量為 20 , 000 寶幣。</li>
            <li>任何贈禮須在 72 小時內完成,否則系統將自動取消贈禮歸還。</li>
            <li>贈送寶幣贈禮方面須額外支付服務費。</li>
            <li>不管任何原因,只要贈禮失敗就不收取服務費。</li>
            <li>帳號保底金為 50,000 寶幣。</li>
        </ul>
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
