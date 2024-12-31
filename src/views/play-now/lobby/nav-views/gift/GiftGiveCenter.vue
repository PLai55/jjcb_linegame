<script setup>
import { ref } from 'vue';
import CurrentCoin from '../charge/CurrentCoin.vue';

const data = ref([
    {
        time: '09-01 12:00',
        nickname: '送禮測試',
        score: 100,
        status: '已領取'
    }
]);
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px]"
    >
        <div
            v-if="data.length"
            class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between"
        >
            <div class="flex-1 basis-5">時間</div>
            <div class="flex-1 basis-10">暱稱</div>
            <div class="flex-1 basis-10">分數</div>
            <div class="flex-1">狀態</div>
        </div>
        <div
            v-if="data.length"
            v-for="item in data"
            class="mb-1 w-[90%] text-center mx-auto flex justify-between"
        >
            <div class="flex-1 basis-5">{{ item.time }}</div>
            <div class="flex-1 basis-10">{{ item.nickname }}</div>
            <div class="flex-1 basis-10">{{ item.score }}</div>
            <div class="flex-1">{{ item.status }}</div>
        </div>
        <div
            class="h-full flex justify-center items-center"
            v-if="data == null || data.length === 0"
        >
            <span class="mb-20">目前尚未有紀錄</span>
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
</style>
