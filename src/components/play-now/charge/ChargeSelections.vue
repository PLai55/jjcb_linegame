<script setup>
import { computed, onMounted, ref } from 'vue';
import ChargeSelectionElement from './ChargeSelectionElement.vue';
// import customedProduct from '@/assets/images/play-now/store/promoted-product-image.webp';
const props = defineProps({
    data: Array,
    hideBuyBtn: Boolean
    // selectedProduct: Object
});

const sortedPromotionProduct = computed(() =>
    props.data.sort((a, b) => {
        if (a.isEvent && b.isEvent) {
            return b.amount - a.amount;
        }
    })
);
</script>
<template>
    <div>
        <div
            class="flex flex-row justify-between mb-2 mt-1"
            :style="
                !hideBuyBtn ? {} : { paddingLeft: '20px', paddingRight: '20px' }
            "
        >
            <div
                class="w-[40%] absolute -top-4 min-[400px]:left-[0rem] left-[-0.7rem]"
            >
                <span class="title base-title">寶幣數量</span>
            </div>
            <div
                class="w-[20%] absolute -top-4 right-[4.7rem] min-[400px]:right-[4.6rem] min-[430px]:right-[4.4rem]"
            >
                <span class="title base-title">金額</span>
            </div>
            <div
                v-if="!hideBuyBtn"
                class="w-[20%] absolute -top-4 right-[1px] min-[430px]:-right-1"
            >
                <span class="title base-title">操作</span>
            </div>
        </div>
        <!-- <div class="hot-item mb-2 mt-[80px]">
            <ChargeSelectionElement
                v-bind="selectedProduct"
                :hideBuyBtn="props.hideBuyBtn"
                :style="
                    !hideBuyBtn
                        ? {}
                        : { paddingLeft: '20px', paddingRight: '20px' }
                "
                :is-promoted-product="true"
                :customize-poduct-image="customedProduct"
            />
        </div> -->
        <div class="scroll-bar mt-4 overflow-auto">
            <ChargeSelectionElement
                v-for="(item, index) in sortedPromotionProduct"
                v-bind="item"
                :hideBuyBtn="props.hideBuyBtn"
                :style="
                    !hideBuyBtn
                        ? {}
                        : { paddingLeft: '20px', paddingRight: '20px' }
                "
            />
        </div>
    </div>
</template>
<style scoped>
.title {
    display: inline-block;
    background-color: #ae7a42;
    color: white;
    border-radius: 33px;
    box-shadow: inset 0px 2px 3px 0 rgba(0, 0, 0, 0.25);
}

/* 基礎樣式 (手機版) */
.base-title {
    padding: 1px 10px;
    font-size: 14px; /* 手機版字體稍微縮小 */
}

.scroll-bar {
    max-height: calc(100vh - 230px);
    padding-top: 18px;
    padding-bottom: 15px;
    padding-right: 5px;
    mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 5%,
        black 95%,
        transparent 100%
    );
    &::-webkit-scrollbar {
        display: none;
    }
    &::-webkit-scrollbar-track {
        display: none;
    }
    &::-webkit-scrollbar-thumb {
        display: none;
    }
}

@media (min-width: 430px) {
    .base-title {
        font-size: 16px; /* 恢復正常字體大小 */
        padding: 2px 10px;
    }
}

@media screen and (max-width: 440px) {
    .hot-item {
        margin-top: 55px;
    }
}
@media screen and (max-width: 400px) {
    .hot-item {
        margin-top: 40px;
    }
}
</style>
