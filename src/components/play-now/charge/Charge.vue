<script setup>
import ChargeSelections from '@/components/play-now/charge/ChargeSelections.vue';
import CurrentCoin from '@/components/play-now/charge/CurrentCoin.vue';
import { reactive, defineAsyncComponent, markRaw } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const selections = [
    {
        coin: '5,025點',
        cash: '$50',
        img: new URL(
            '@/assets/images/play-now/store/discount-05.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(50, 5025);
        }
    },
    {
        coin: '10,100點',
        cash: '$100',
        img: new URL(
            '@/assets/images/play-now/store/discount-1.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(100, 10100);
        }
    },
    {
        coin: '30,600點',
        cash: '$300',
        img: new URL(
            '@/assets/images/play-now/store/discount-2.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(300, 30600);
        }
    },
    {
        coin: '52,000點',
        cash: '$500',
        img: new URL(
            '@/assets/images/play-now/store/discount-4.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(500, 52000);
        }
    },
    {
        coin: '110,000點',
        cash: '$1,000',
        img: new URL(
            '@/assets/images/play-now/store/discount-10.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(1000, 110000);
        }
    },
    {
        coin: '230,000點',
        cash: '$2,000',
        img: new URL(
            '@/assets/images/play-now/store/discount-15.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(2000, 230000);
        }
    },
    {
        coin: '360,000點',
        cash: '$3,000',
        img: new URL(
            '@/assets/images/play-now/store/discount-20.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(3000, 360000);
        }
    },
    {
        coin: '640,000點',
        cash: '$5,000',
        img: new URL(
            '@/assets/images/play-now/store/discount-28.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(5000, 640000);
        }
    },
    {
        coin: '1,350,000點',
        cash: '$10,000',
        img: new URL(
            '@/assets/images/play-now/store/discount-35.png',
            import.meta.url
        ).href,
        btnFn: () => {
            handleSelect(10000, 1350000);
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

const uStore = useUserInfoStore();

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
        content: markRaw(
            defineAsyncComponent(() => import('./ChargeMethods.vue'))
        ),
        title: '行動支付',
        pageData: selectedTopup
    });
    props.setReturnable(true);
};
</script>

<template>
    <div class="h-dvh flex flex-col">
        <div class="scroll-bar flex flex-col w-[90%] mx-auto overflow-y-auto">
            <ChargeSelections :data="selections" :class="'mt-5'" />
        </div>
        <CurrentCoin />
    </div>
</template>

<style scoped>
.scroll-bar {
    max-height: calc(100% - 200px);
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
