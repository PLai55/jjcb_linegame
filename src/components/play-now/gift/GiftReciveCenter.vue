<script setup>
import { ref, onMounted } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { format } from 'date-fns';
import { list, receive } from '@/api/gift';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { showReminder } from '@/components/play-now/popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { is } from 'date-fns/locale';

const { updateCoin } = useUserInfoStore();

const myReceivedGiftList = ref([]);
const getGiftList = async () => {
    try {
        showLoading();
        const result = await list({
            type: 'received'
        });

        const { data } = result.data;
        const recivedList =
            data?.map((d) => {
                return {
                    id: d.id,
                    time: d.send_time,
                    giverName: d.giver_nickname,
                    amount: d.gift_content.amount_apy,
                    status: d.status,
                    isExpired: d.is_expired
                };
            }) || [];

        myReceivedGiftList.value = recivedList;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const confirmReceive = async (id) => {
    try {
        showLoading();
        const result = await receive({
            gift_id: id
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('領取成功').then(async () => {
                await updateCoin();
                await getGiftList();
            });
        }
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
        class="w-full h-70dvh pb-4 overflow-y-scroll text-gray-200 text-[13px]"
    >
        <div v-if="myReceivedGiftList.length">
            <div
                class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between"
            >
                <div class="flex-1 basis-5">時間</div>
                <div class="flex-1 basis-10">暱稱</div>
                <div class="flex-1 basis-10">分數</div>
                <div class="flex-1">狀態</div>
            </div>
            <div
                v-for="item in myReceivedGiftList"
                class="mb-1 w-[90%] text-center mx-auto flex items-center justify-between"
            >
                <div class="flex-1 basis-5">
                    {{ format(item.time, 'yyyy-MM-dd HH:mm:ss') }}
                </div>
                <div class="flex-1 basis-10">{{ item.giverName }}</div>
                <div class="flex-1 basis-10">
                    {{ formatWithCommas(item.amount, 0) }}
                </div>
                <div class="flex-1">
                    <button
                        v-if="item.status === 'pending'"
                        type="button"
                        class="text-sm bg-gradient-yellow p-1 text-coffee rounded-full"
                        @click="confirmReceive(item.id)"
                    >
                        待接收
                    </button>
                    <span v-else-if="item.isExpired">已過期</span>
                    <span v-else>已接收</span>
                </div>
            </div>
        </div>
        <div class="h-full flex justify-center items-center" v-else>
            <span class="mb-20">目前尚未有紀錄</span>
        </div>
    </div>
</template>

<style scoped>
/* ::-webkit-scrollbar {
    display: none;
} */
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
