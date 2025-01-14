<script setup>
import { reactive, ref } from 'vue';
import off95percent from '@/assets/images/play-now/store/store-95off.png';
import coinsLarge from '@/assets/images/play-now/store/store-coins-large.png';
import coinsMedium from '@/assets/images/play-now/store/store-coins-medium.png';
import coinsSmall from '@/assets/images/play-now/store/store-coins-small.png';
import ChargeSelections from '@/views/play-now/lobby/nav-views/charge/components/ChargeSelections.vue';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import Charge from '@/views/play-now/lobby/v1/nav-views/ChargeMethods.vue';

const selections = [
    {
        coin: '50000點',
        cash: '$50',
        img: coinsSmall,
        btnFn: () => {
            alert('111');
            handleSelect(50, 50000);
        }
    },
    {
        coin: '11,000點',
        cash: '$100',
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
        coin: '51,000點',
        cash: '$500',
        img: coinsSmall,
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
        coin: '220,000點',
        cash: '$2,000',
        img: coinsLarge,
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
        coin: '1,110,000點',
        cash: '$10,000',
        img: off95percent,
        btnFn: () => {
            console.log('購買');
        }
    }
];

const props = defineProps({
    openPopup: Function,
    setReturnable: Function,
    navigateToPage: Function
});

const selectedTopup = reactive({
    coin: 0,
    cash: 0
});

const handleSelect = (cash, coin) => {
    selectedTopup.cash = cash;
    selectedTopup.coin = coin;
};
const showConfirm = ref(false);
const showSelections = ref(false);
</script>

<template>
    <template v-if="selectedTopup.coin && selectedTopup.cash">
        <Charge :topup="selectedTopup" />
    </template>
    <template v-else>
        <div class="scroll-bar flex flex-col w-[90%] mx-auto overflow-y-auto">
            <ChargeSelections :data="selections" :class="'mt-5'" />
        </div>
    </template>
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
</style>
