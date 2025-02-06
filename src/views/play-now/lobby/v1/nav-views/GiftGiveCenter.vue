<script setup>
import { ref, onMounted } from 'vue';
import { list } from '@/api/v1/gift';
import { formatWithCommas } from '@/utils/common';
import { format } from 'date-fns';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';

const myGivenGiftList = ref([]);

const getGiftList = async () => {
    try {
        showLoading();
        const result = await list({
            type: 'sent'
        });

        const { data } = result.data;
        const sendList = data.map((d) => {
            return {
                time: d.send_time,
                reciverName: d.receiver_nickname,
                amount: d.gift_content.amount_apy,
                status: d.status
            };
        });

        myGivenGiftList.value = sendList;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};
onMounted(async () => {
    await getGiftList();
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px]"
    >
        <div v-if="myGivenGiftList.length">
            <div
                class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between"
            >
                <div class="flex-1 basis-5">時間</div>
                <div class="flex-1 basis-10">暱稱</div>
                <div class="flex-1 basis-10">分數</div>
                <div class="flex-1">狀態</div>
            </div>
            <div
                v-for="item in myGivenGiftList"
                class="mb-1 text-center mx-auto flex justify-between items-center px-2"
            >
                <div class="flex-1 basis-5">
                    {{ format(item.time, 'yyyy-MM-dd HH:mm:ss') }}
                </div>
                <div class="flex-1 basis-10">{{ item.reciverName }}</div>
                <div class="flex-1 basis-10">
                    {{ formatWithCommas(item.amount, 0) }}
                </div>
                <div class="flex-1">{{ item.status }}</div>
            </div>
        </div>
        <div v-else class="h-full flex justify-center items-center">
            <span class="mb-20">目前尚未有紀錄</span>
        </div>
    </div>
</template>

<style scoped>
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}
</style>
