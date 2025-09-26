<script setup>
import gameCoin from '@/assets/images/play-now/icon-coin-01.webp';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { formatWithCommas } from '@/utils/common';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';
import firstTopupProductImage from '@/assets/images/play-now/store/first-topup-image.webp';
const { officialProfile } = storeToRefs(useUserInfoStore());

const isFirstTopup = ref(officialProfile.value.isFirstCharge);
const customizeDisplayImage = computed(() => {
    return isFirstTopup.value
        ? firstTopupProductImage
        : props.customizePoductImage;
});

const additionalValue = (point, additionalPoint) => {
    return `${additionalPoint / point}%`;
};
const props = defineProps({
    describe: String,
    amount: Number,
    image: String,
    point: Number,
    gift_point: Number,
    isEvent: Boolean,
    btnFn: Function,
    hideBuyBtn: Boolean,
    isPromotedProduct: {
        type: Boolean,
        default: false
    },
    customizePoductImage: {
        type: String,
        default: null
    }
});
</script>
<template>
    <div
        class="flex justify-around items-end gap-x-3 w-full h-20 pb-10 bg-contain bg-no-repeat bg-center mb-2"
        :class="
            props.isEvent
                ? 'bg-[url(@/assets/images/play-now/store/promotion-shelf.webp)]'
                : 'bg-[url(@/assets/images/play-now/store/store-shelf.webp)]'
        "
    >
        <div
            v-if="!isPromotedProduct"
            class="min-w-24 h-10 w-[95%] game-coin rounded-full text-sm text-[#333333] flex justify-center"
        >
            <div class="flex justify-center gap-x-1 items-center">
                <img :src="gameCoin" />
                <div v-if="props.isEvent" class="relative">
                    <span class="line-through">
                        {{ formatWithCommas(props.point, 0) }}
                    </span>
                    <span
                        class="absolute -translate-y-5 left-1/2 -translate-x-1/2 text-red-500 text-base"
                    >
                        {{ formatWithCommas(props.describe, 0) }}
                    </span>
                </div>
                <span v-else>{{ formatWithCommas(props.point, 0) }}</span>
            </div>
        </div>
        <div
            class="min-w-12 w-[50%] h-[50px] relative"
            v-if="!isPromotedProduct"
        >
            <img
                :src="props.image"
                class="absolute w-full h-full object-scale-down"
            />
            <span
                class="absolute left-1/2 -translate-x-1/2 bottom-0 text-white text-shadow-md text-[14px] min-[400px]:text-[16px] min-[400px]:-bottom-1 w-full"
            >
                {{
                    props.isEvent
                        ? `+${additionalValue(props.amount, props.gift_point)}`
                        : formatWithCommas(props.gift_point, 0)
                }}
            </span>
        </div>
        <div v-else class="w-[95%] relative">
            <img
                :src="customizeDisplayImage"
                alt=""
                class="relative z-30 top-4 min-w-[150px]"
            />
            <img
                class="absolute bottom-[200%] w-[240px] h-[240px] left-[0%] light"
                src="@/assets/images/play-now/store/product-light-effect.webp"
                alt="促銷商品效果圖片"
            />
        </div>
        <div
            class="h-[40px] min-w-14 cash-coin text-sm flex justify-center items-center"
        >
            {{ formatWithCommas(props.amount, 0) }}
        </div>
        <div v-if="!props.hideBuyBtn">
            <GenericBtn
                :size="'xs'"
                :color="'newLightGreen'"
                :is-border-exist="true"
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
        0px 4px 4px 0 rgba(0, 0, 0, 0.25),
        inset 0px -3px 10px 0 rgba(0, 0, 0, 0.15);
    img {
        width: 20px;
        height: 20px;
        filter: drop-shadow(0px 0px 2px #0000005e);
    }
}

.cash-coin {
    position: relative;
    color: #333333;
    font-weight: bold;
    padding: 2px 20px;
    border-radius: 100px;
    text-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 025);
    background-image: linear-gradient(to bottom, #fff3cc, #ffd476);
    box-shadow:
        0px 4px 4px 0 rgba(0, 0, 0, 0.25),
        inset 0px -3px 10px 0 rgba(0, 0, 0, 0.15);
}
.light {
    top: -50%;
    animation: lightSpaning 6s linear infinite;
}

@keyframes lightSpaning {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
</style>
