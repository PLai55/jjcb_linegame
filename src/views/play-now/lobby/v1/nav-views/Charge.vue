<script setup>
import { reactive, ref, defineAsyncComponent, onMounted } from 'vue';
import off95percent from '@/assets/images/play-now/store/discount-5.png';
import off10percent from '@/assets/images/play-now/store/discount-10.png';
import off11percent from '@/assets/images/play-now/store/discount-11.png';

import coinsLarge from '@/assets/images/play-now/store/store-coins-large.png';
import coinsMedium from '@/assets/images/play-now/store/store-coins-medium.png';
import coinsSmall from '@/assets/images/play-now/store/store-coins-small.png';
import ChargeSelections from '@/views/play-now/lobby/nav-views/charge/components/ChargeSelections.vue';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import ChargeMethods from '@/views/play-now/lobby/v1/nav-views/ChargeMethods.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
const uStore = useUserInfoStore();
const selections = [
    {
        coin: '5,000點',
        cash: '$50',
        img: coinsSmall,
        btnFn: () => {
            handleSelect(50, 50000);
        }
    },
    {
        coin: '11,000點',
        cash: '$100',
        img: coinsSmall,
        btnFn: () => {
            handleSelect(100, 11000);
        }
    },
    {
        coin: '33,000點',
        cash: '$300',
        img: coinsSmall,
        btnFn: () => {
            handleSelect(300, 33000);
        }
    },
    {
        coin: '55,000點',
        cash: '$500',
        img: coinsSmall,
        btnFn: () => {
            handleSelect(500, 55000);
        }
    },
    {
        coin: '110,000點',
        cash: '$1,000',
        img: coinsMedium,
        btnFn: () => {
            handleSelect(1000, 110000);
        }
    },
    {
        coin: '220,000點',
        cash: '$2,000',
        img: coinsLarge,
        btnFn: () => {
            handleSelect(2000, 220000);
        }
    },
    {
        coin: '330,000點',
        cash: '$3,000',
        img: coinsLarge,
        btnFn: () => {
            handleSelect(3000, 330000);
        }
    },
    {
        coin: '550,000點',
        cash: '$5,000',
        img: off10percent,
        btnFn: () => {
            handleSelect(5000, 550000);
        }
    },
    {
        coin: '1,110,000點',
        cash: '$10,000',
        img: off11percent,
        btnFn: () => {
            handleSelect(10000, 1100000);
        }
    }
];

const emits = defineEmits(['openPopupMidair', 'close', 'emitParent']);
const props = defineProps({
    openPopup: Function,
    setReturnable: Function,
    navigateToPage: Function,
    updateTitle: Function,
    activeTabProp: Number,
    pageData: Object || null
});

const selectedTopup = reactive({
    coin: 0,
    cash: 0
});

const handleSelect = (cash, coin) => {
    selectedTopup.cash = cash;
    selectedTopup.coin = coin;

    if (uStore.officialProfile.vip === 0) {
        alert('請先完成手機綁定');
        return;
    }
    props.navigateToPage({
        content: defineAsyncComponent(() => import('./ChargeMethods.vue')),
        title: '行動支付',
        pageData: selectedTopup
    });
    props.setReturnable(true);
};
const showConfirm = ref(false);
const showSelections = ref(false);

onMounted(() => {
    console.log(props.pageData);
});
</script>

<template>
    <!-- <template v-if="selectedTopup.coin && selectedTopup.cash">
        <ChargeMethods :topup="selectedTopup" />
    </template>
    <template v-else>
        <div class="scroll-bar flex flex-col w-[90%] mx-auto overflow-y-auto">
            <ChargeSelections :data="selections" :class="'mt-5'" />
        </div>
    </template> -->
    <div class="scroll-bar flex flex-col w-[90%] mx-auto overflow-y-auto">
        <ChargeSelections :data="selections" :class="'mt-5'" />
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
</style>
