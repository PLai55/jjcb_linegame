<script setup>
import coinIcon from '@/assets/images/play-now/icon-coin-01.png';
import GenericBtn from './GenericBtn.vue';
import { computed } from 'vue';

const props = defineProps({
    hideDivider: {
        type: Boolean,
        default: false
    },
    hideButton: {
        type: Boolean,
        default: false
    },
    hideCoin: {
        type: Boolean,
        default: false
    },
    image: {
        type: String,
        default: ''
    },
    coinAmount: {
        type: String,
        default: '10,000'
    },
    cashAmount: {
        type: String,
        default: '$100'
    },
    btnFn: Function
});

const hideDivider = computed(() => {
    return props.hideDivider ? { border: '0' } : '';
});
</script>

<template>
    <button
        type="button"
        class="square w-[100px] gap-1 flex justify-center items-center flex-col text-[#452201] rounded-[12px] py-2 px-4"
        @click="btnFn"
    >
        <div
            class="border-b-[1px] border-[#cdc2a2] pb-1 h-[20px]"
            :style="hideDivider"
        >
            <img :src="image" class="w-full h-full" />
        </div>
        <div class="text-[13px] font-extrabold leading-[20px] h-[20px]">
            <img
                v-if="!props.hideCoin"
                :src="coinIcon"
                class="inline h-[20px] -mt-1"
            />
            {{ props.coinAmount }}
        </div>
        <GenericBtn
            v-if="!props.hideButton"
            :color="'green'"
            :size="'inSquare'"
            :class="'w-full h-full'"
            :text="props.cashAmount"
        />
    </button>
</template>

<style scoped>
.square {
    background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
    box-shadow:
        0 8px 16px 0 rgba(69, 34, 1, 0.32),
        inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
        inset 0 2px 1px 0 #fafafa;
    text-shadow: 1px 1px 0 #fff8e4;
}
.text {
    font-weight: 800;
}
</style>
