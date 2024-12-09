<script setup>
import { Search } from 'lucide-vue-next';
import { CircleX } from 'lucide-vue-next';

const handleClear = () => {};
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full pt-[20px] flex justify-center items-center"
    >
        <div class="search-bar w-[80%] h-[64px] top-[-4px] text-start">
            <div
                class="input-box flex justify-center items-center font-stretch-90"
            >
                <Search :stroke-width="3" class="icon-search" />
                <input type="text" placeholder="請輸入遊戲名稱" value="" />
                <div class="btn-clear" @click="handleClear">
                    <CircleX />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.search-bar {
    background-color: rgba(253, 227, 151, 0.72);
    border-bottom: 2px solid #fff8e4;
    box-shadow:
        0 4px 16px 0 rgba(69, 34, 1, 0.72),
        0 2px 0 0 #fff8e4;
    border-radius: 0 0 12px 12px;

    /* -webkit-transform: translate(-50%, 0);
    transform: translate(-50%, 0); */
    padding: 8px 16px;

    .input-box {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        border-radius: 8px;
        border: 1px solid #cdc2a2;
        background-color: #fff8e4;
        position: relative;

        .icon-search {
            width: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
        }

        input {
            width: calc(100% - 64px);
            text-align: left;
            padding: 0;
            height: 100%;
            border: none;
            color: #452201;
            text-shadow: 1px 1px 0 #fff8e4;
            font-size: 14px;
            font-weight: 800;
        }

        .btn-clear {
            width: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
        }
    }
}
</style>
