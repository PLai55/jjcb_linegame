<script setup>
import { gashCommodity, gashEventCommodity } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import ChargeSelections from '@/components/play-now/charge/ChargeSelections.vue';
import CurrentCoin from '@/components/play-now/charge/CurrentCoin.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { defineAsyncComponent, markRaw, onMounted, reactive, ref } from 'vue';
import { useReminderPopup } from '@/composables/useReminderPopup';

const selections = ref([]);
const promotedProduct = ref([]);
const promotedType = '10000';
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
const { showReminder } = useReminderPopup();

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
    showLoading();
    try {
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
            promotedProduct.value = selections.value.find(
                (item) => item.type === promotedType
            );
            selections.value = selections.value.filter(
                (item) => item.type !== promotedType
            );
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
    <div class="h-full flex flex-col mt-4">
        <div class="flex flex-col w-[90%] mx-auto">
            <ChargeSelections
                :data="selections"
                :class="'mt-5 relative'"
                :selected-product="promotedProduct"
            />
        </div>
        <CurrentCoin />
    </div>
</template>

<style scoped>
.scroll-bar {
    max-height: calc(100vh - 200px);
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
        display: none;
    }
    &::-webkit-scrollbar-track {
        display: none;
    }
    &::-webkit-scrollbar-thumb {
        display: none;
    }
}
</style>
