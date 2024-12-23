<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useCoinStore } from '@/stores/useCoinStore';
import { useLoading } from '@/vue-hooks/useLoading';
import InputSideLabel from '@/components/data-entry/InputSideLabel';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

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
        <div class="flex flex-col gap-2">
            <div class="text-[#fcf202] text-left text-[12px]">
                綁定手機，贈送3000實幣
            </div>
            <div class="w-[100%] h-[39px] relative flex flex-row gap-2">
                <InputSideLabel
                    :placeholder="`台灣(+886)`"
                    :hideLabel="true"
                    class="basis-[40%]"
                />
                <InputSideLabel
                    :placeholder="`請輸入手機號碼`"
                    :hideLabel="true"
                />
            </div>
            <div class="w-[100%] h-[39px] flex flex-row gap-2">
                <InputSideLabel
                    :placeholder="`請輸入驗證碼`"
                    :hideLabel="true"
                />
                <GenericBtn
                    :size="'small'"
                    :color="'purple'"
                    text="發送驗證碼"
                />
            </div>
            <GenericBtn
                :size="'small'"
                :color="'green'"
                text="綁定"
                class="mt-4"
            />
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
