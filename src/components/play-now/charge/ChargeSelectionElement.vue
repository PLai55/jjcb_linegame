<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import gameCoin from '@/assets/images/play-now/icon-coin-01.png';
import { formatWithCommas } from '@/utils/common';
const props = defineProps({
    describe: String,
    amount: Number,
    img: String,
    btnFn: Function,
    hideBuyBtn: Boolean
});
</script>
<template>
    <div
        class="flex w-full h-20 justify-between place-items-end pb-7 bg-[url('@/assets/images/play-now/store/store-shelf.png')] bg-contain bg-no-repeat bg-center"
    >
        <div
            class="h-[40px] place-items-center w-[125px] game-coin flex justify-between text-[14px] px-2"
        >
            <img :src="gameCoin" />
            {{ formatWithCommas(props.describe, 0) }}
        </div>

        <div class="flex-1 h-[50px]">
            <img
                :src="props.img"
                class="w-full h-full object-scale-down origin-bottom"
            />
        </div>
        <div class="h-[40px] w-[75px] cash-coin leading-[35px] text-[14px]">
            {{ formatWithCommas(props.amount, 0) }}
        </div>
        <div v-if="!props.hideBuyBtn" class="ml-3">
            <GenericBtn
                :size="'inCharge'"
                :color="'blue'"
                :class="'w-full'"
                :text="'購買'"
                :btnFn="props.btnFn"
            ></GenericBtn>
        </div>
    </div>
</template>
<style scoped>
.game-coin {
    font-weight: bold;
    background-color: #fff;
    border-radius: 100px;
    box-shadow:
        0px 2px 5px #0000008e,
        inset -5px -5px 5px #0000002e;
    img {
        width: 20px;
        height: 20px;
        filter: drop-shadow(0px 0px 2px #0000005e);
    }
}

.cash-coin {
    position: relative;
    color: #72333f;
    font-weight: bold;
    padding: 2px 10px;
    border-radius: 100px;
    text-shadow: -1px -1px 0px #fefdf9;
    background-image: linear-gradient(90deg, #fbc428, #fde191);
    &:after {
        content: '';
        position: absolute;
        display: block;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 96%;
        height: 94%;
        border-radius: 100px;
        border: 1px solid #a05fa6;
        mask-image: linear-gradient(90deg, #ffffff00, #ffffff);
    }
}
</style>
