<script setup>
const props = defineProps({
    openPopupMidair: Function
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#7D523D] text-[14px] mt-4"
    >
        <ul class="flex flex-col text-left gap-1 px-5 pl-10 list-decimal">
            <li>需完成手機綁定才可使用收禮與贈禮功能。</li>
            <li>每日贈禮額度於凌晨 00 : 00 : 00 重置。</li>
            <li>單筆贈禮最低數量為 20,000 寶幣。</li>
            <li>任何贈禮須在 72 小時內完成,否則系統將自動取消贈禮歸還。</li>
            <li>贈送寶幣贈禮方面須額外支付服務費。</li>
            <li>不管任何原因,只要贈禮失敗就不收取服務費。</li>
            <li>帳號保底金為 100,000 寶幣，持有分數不足則不可贈禮。</li>
            <li>保留分數不可用於贈禮，但可隨玩家遊戲打碼量進行釋出。</li>
            <li>
                每筆儲值的鎖定分數以儲值當天為第一天計算，並在第八天凌晨
                00:00:00 自動歸零，各筆儲值的鎖定時效均獨立計算。
            </li>
            <li>最後鎖定時間指的是所有儲值鎖定分數全部解鎖的最晚時刻。</li>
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
