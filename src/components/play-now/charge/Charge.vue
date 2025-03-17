<script setup>
import { gashCommodity, gashEventCommodity } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import ChargeSelections from '@/components/play-now/charge/ChargeSelections.vue';
import CurrentCoin from '@/components/play-now/charge/CurrentCoin.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { defineAsyncComponent, markRaw, onMounted, reactive, ref } from 'vue';
import { showReminder } from '../popup/popupService';

const amountImgMap = {
    event: new URL(
        '@/assets/images/play-now/store/discount-300.gif',
        import.meta.url
    ).href,
    50: new URL(
        '@/assets/images/play-now/store/discount-05.png',
        import.meta.url
    ).href,
    100: new URL(
        '@/assets/images/play-now/store/discount-1.png',
        import.meta.url
    ).href,
    300: new URL(
        '@/assets/images/play-now/store/discount-2.png',
        import.meta.url
    ).href,
    500: new URL(
        '@/assets/images/play-now/store/discount-4.png',
        import.meta.url
    ).href,
    1000: new URL(
        '@/assets/images/play-now/store/discount-10.png',
        import.meta.url
    ).href,
    2000: new URL(
        '@/assets/images/play-now/store/discount-15.png',
        import.meta.url
    ).href,
    3000: new URL(
        '@/assets/images/play-now/store/discount-20.png',
        import.meta.url
    ).href,
    5000: new URL(
        '@/assets/images/play-now/store/discount-28.png',
        import.meta.url
    ).href,
    10000: new URL(
        '@/assets/images/play-now/store/discount-35.png',
        import.meta.url
    ).href
};

const selections = ref([]);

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
    type: '',
    amount: 0
});

const handleSelect = (type, amount) => {
    selectedTopup.type = type;
    selectedTopup.amount = amount;

    if (uStore.officialProfile.vip === 0) {
        showReminder('請先完成手機綁定').then(() => {
            props.navigateToPage({
                content: defineAsyncComponent(
                    () => import('@/components/play-now/mine/Mine.vue')
                )
            });
        });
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

async function getGashItems() {
    try {
        showLoading();
        const gashItemsResult = await gashCommodity();
        // 活動的商品，有需要才會顯示
        const gashEventItemsResult = await gashEventCommodity();

        const { code, data } = gashItemsResult.data;
        const eventData = gashEventItemsResult.data.data;
        if (code === constant.ResponseCode.Success) {
            const normalSelections = data.map((item) => ({
                ...item,
                isEvent: false,
                btnFn: () => handleSelect(item.type, item.amount)
            }));
            const eventSelections =
                eventData?.map((item) => {
                    return {
                        ...item,
                        isEvent: true,
                        btnFn: () => handleSelect(item.type, item.amount)
                    };
                }) || [];
            selections.value = [...eventSelections, ...normalSelections];
        }
    } catch (error) {
        console.error(error);
    } finally {
        hideLoading();
    }
}

onMounted(async () => {
    await getGashItems();
});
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
