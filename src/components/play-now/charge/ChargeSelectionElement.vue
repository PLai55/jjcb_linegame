<script setup>
import gameCoin from '@/assets/images/play-now/icon-coin-01.webp';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { formatWithCommas } from '@/utils/common';
const props = defineProps({
    describe: String,
    amount: Number,
    image: String,
    point: Number,
    gift_point: Number,
    isEvent: Boolean,
    btnFn: Function,
    hideBuyBtn: Boolean
});
</script>
<template>
    <div
        class="flex justify-around items-end gap-x-1 w-full h-20 pb-7 bg-[url('@/assets/images/play-now/store/store-shelf.webp')] bg-contain bg-no-repeat bg-center"
    >
        <div
            class="min-w-24 h-10 w-full game-coin rounded-full flex justify-center gap-x-1 items-center text-sm"
        >
            <img :src="gameCoin" />
            <div v-if="props.isEvent" class="relative">
                <span
                    class="absolute -translate-y-3 left-1/2 -translate-x-1/2 text-red-500 text-xs line-through"
                >
                    100,000
                </span>
                <span>{{ formatWithCommas(props.describe, 0) }}</span>
            </div>
            <span v-else>{{ formatWithCommas(props.point, 0) }}</span>
        </div>

        <div class="min-w-12 w-3/4 h-[50px] relative">
            <img
                :src="props.image"
                class="absolute w-full h-full object-scale-down"
            />
            <span
                v-if="!props.isEvent"
                class="absolute left-1/2 -translate-x-1/2 -bottom-1 text-white text-shadow-md"
            >
                {{ formatWithCommas(props.gift_point, 0) }}
            </span>
        </div>
        <div
            class="h-[40px] min-w-14 cash-coin text-sm flex justify-center items-center"
        >
            {{ formatWithCommas(props.amount, 0) }}
        </div>
        <div v-if="!props.hideBuyBtn">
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
