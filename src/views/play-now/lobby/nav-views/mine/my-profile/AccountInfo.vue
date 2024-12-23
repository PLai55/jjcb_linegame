<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useCoinStore } from '@/stores/useCoinStore';
import { ChevronRight, RefreshCcw } from 'lucide-vue-next';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

// 顯示用戶金幣
const money = ref('999,999,999');
const getMoneyValue = async () => {
    const { coins } = useCoinStore();
    money.value = coins;
    money.value = '999,999,999';
};

onMounted(async () => {
    await getMoneyValue();
    nextTick(() => {
        emit('componentLoaded');
    });
});
</script>

<template>
    <div class="account-info-box">
        <div class="info-header">
            <div>實幣</div>
        </div>
        <div class="info-content">
            <div class="my-money font-stretch-90">
                {{ money }}
                <div class="refresh hover: cursor-pointer">
                    <RefreshCcw />
                </div>
            </div>
        </div>

        <div class="info-footer">
            <div>今日贏分: 1,000</div>
        </div>
    </div>
</template>

<style scoped>
.account-info-box {
    width: 100%;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: flex-center;
    flex-direction: column;
    position: relative;
    padding-top: 10px;
    padding-bottom: 10px;

    &::before {
        content: '';
        position: absolute;
        display: block;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0),
            #bc805d,
            rgba(255, 255, 255, 0)
        );
    }

    .info-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        color: #efba31;

        p {
            font-size: 12px;
            margin-top: -4px;
        }
    }

    .info-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;

        .my-money {
            /* width: calc((100% - 24px) / 2); */
            width: 100%;
            color: #efba31;
            text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.831);
            font-size: 40px;
            font-weight: 800;
            line-height: 1;
            left: 0;
            letter-spacing: 2px;
            text-align: left;

            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-direction: row;

            .refresh {
                padding-right: 12px;
                padding-top: 8px;
            }
        }
    }

    .info-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        font-size: 12px;
        color: #e4a4a5;
    }
}
</style>
