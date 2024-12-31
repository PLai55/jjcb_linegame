<script setup>
import ChargeSelectionElement from './charge/ChargeSelectionElement.vue';
import lineplay from '@/assets/images/play-now/store/store-payment-linepay.png';
import ChargeSelections from './charge/ChargeSelections.vue';

import off95percent from '@/assets/images/play-now/store/store-95off.png';
import coins from '@/assets/images/play-now/store/store-coins.png';
import coinsHuge from '@/assets/images/play-now/store/store-coins-huge.png';
import coinsLarge from '@/assets/images/play-now/store/store-coins-large.png';
import coinsMedium from '@/assets/images/play-now/store/store-coins-medium.png';
import coinsSmall from '@/assets/images/play-now/store/store-coins-small.png';
import CurrentCoin from './charge/CurrentCoin.vue';
import Input from '@/components/data-entry/Input.vue';
import InputSideLabel from '@/components/data-entry/InputSideLabel.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const selections = [
    {
        coin: '1,110,000點',
        cash: '$10,000',
        img: off95percent,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '550,000點',
        cash: '$5,000',
        img: off95percent,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '220,000點',
        cash: '$2,000',
        img: coinsLarge,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '110,000點',
        cash: '$1,000',
        img: coinsMedium,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '51,000點',
        cash: '$500',
        img: coinsSmall,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '22,000點',
        cash: '$200',
        img: coinsSmall,
        btnFn: () => {
            console.log('購買');
        }
    },
    {
        coin: '11,000點',
        cash: '$100',
        img: coinsSmall,
        btnFn: () => {
            console.log('購買');
        }
    }
];
</script>
<template>
    <div class="scroll-bar w-[90%] mx-auto overflow-y-auto">
        <div class="divider w-full pb-5 gap-3 flex flex-row justify-center">
            <div class="flex flex-col flex-1 gap-2">
                <InputSideLabel
                    :hideLabel="true"
                    :placeholder="'輸入儲值卡序號'"
                    :modelValue="''"
                />
                <InputSideLabel
                    :hideLabel="true"
                    :placeholder="'輸入儲值卡密碼'"
                    :modelValue="''"
                />
            </div>
            <div class="flex place-self-end">
                <GenericBtn
                    :size="'mini'"
                    :color="'blue'"
                    :text="'儲值'"
                    :class="'mt-5'"
                />
            </div>
        </div>
        <div class="flex flex-col mx-auto">
            <ChargeSelections
                :data="selections"
                :class="'mt-5'"
                :hideBuyBtn="true"
            />
        </div>
    </div>
    <CurrentCoin />
</template>
<style scoped>
.scroll-bar {
    height: calc(100% - 200px);
    padding-top: 15px;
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
        height: 4px;
        width: 5px;
    }
    &::-webkit-scrollbar-track {
        background-color: transparent;
        margin: 20px;
    }
    &::-webkit-scrollbar-thumb {
        border-radius: 10px;
        width: 4px;
        background-color: #aa5364;
    }
}
.divider {
    position: relative;
    &:after {
        position: absolute;
        content: '';
        display: block;
        width: 90%;
        height: 2px;
        bottom: 0;
        background-image: linear-gradient(
            90deg,
            transparent 0%,
            #ffcd79 50%,
            transparent 100%
        );
    }
}
</style>
