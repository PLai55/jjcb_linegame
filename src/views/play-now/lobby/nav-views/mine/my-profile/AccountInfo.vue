<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useCoinStore } from '@/stores/useCoinStore';
import { ChevronRight, RefreshCcw } from 'lucide-vue-next';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

// 顯示用戶金幣
const money = ref(0);
const getMoneyValue = async () => {
    const { coins } = useCoinStore();
    money.value = coins;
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
            <div>帳戶資產</div>

            <!-- TODO: 顯示更多流水 -->
            <p
                class="flex justify-end place-items-end flex-row hover: cursor-pointer"
            >
                更多流水
                <ChevronRight class="pt-[5px]" />
            </p>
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
            <div>今日收益: 1,000</div>
            <div>單筆最高收益: 12,000</div>
        </div>
    </div>
</template>

<style scoped>
.account-info-box {
    width: 100%;
    border-radius: 16px;
    padding: 8px;
    margin-top: 24px;
    background-image: linear-gradient(to bottom, #fbc323, #fde397);
    border: 4px solid #fafafa;
    box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);
    display: flex;
    justify-content: center;
    align-items: flex-center;
    flex-direction: column;

    .info-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;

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
        padding: 8px 0;

        .my-money {
            /* width: calc((100% - 24px) / 2); */
            width: 100%;
            color: #452201;
            text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.48);
            font-size: 28px;
            font-weight: 800;
            left: 0;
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
        color: gray;
    }
}
</style>
