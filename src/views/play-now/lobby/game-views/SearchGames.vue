<script setup>
import { Search } from 'lucide-vue-next';
import { Trash2 } from 'lucide-vue-next';

const handleClear = () => {};
</script>

<template>
    <div class="max-w-[430px] w-full h-full flex justify-center items-center">
        <div class="search-bar w-[80%] h-[64px] -mt-[10px] text-start">
            <div class="input-box flex justify-center items-center p-1">
                <Search :stroke-width="3" class="icon-search h-4" />
                <input
                    class="placeholder:text-[#452201] placeholder:font-bold placeholder:text-[18px]"
                    type="text"
                    placeholder="請輸入遊戲名稱"
                    value=""
                />
                <div class="btn-clear" @click="handleClear">
                    <Trash2 class="h-5" />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.search-bar {
    background-color: #d07196;
    box-shadow:
        0 4px 16px 0 rgba(69, 34, 1, 0.72),
        -3px -3px 4px 0 #a9677c inset,
        1px 1px 5px 0 #ffd2e4 inset;
    border-radius: 0 0 20px 20px;

    /* -webkit-transform: translate(-50%, 0);
    transform: translate(-50%, 0); */
    padding: 16px 16px;

    .input-box {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        border-radius: 100px;
        background-color: #ffffff;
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
            text-shadow: 1px 1px 0 #ffffff;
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
