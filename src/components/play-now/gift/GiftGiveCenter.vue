<script setup>
import { list, recycle } from '@/api/gift';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { onMounted, ref } from 'vue';

const { updateCoin } = useUserInfoStore();
const { showReminder } = useReminderPopup();
const myGivenGiftList = ref([]);

const getGiftList = async () => {
    try {
        showLoading();
        const result = await list({
            type: 'sent'
        });

        const { data } = result.data;
        const sendList =
            data
                ?.map((d) => {
                    return {
                        id: d.id,
                        time: d.send_time,
                        reciverName: d.receiver_nickname,
                        amount: d.gift_content.amount_pay,
                        status: d.status,
                        isExpired: d.is_expired
                    };
                })
                .sort((a, b) => new Date(b.time) - new Date(a.time)) || [];

        myGivenGiftList.value = sendList;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const confirmRecover = async (id) => {
    try {
        showLoading();
        const result = await recycle({
            gift_id: id
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('收回成功').then(async () => {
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
        class="w-full mt-6 h-70dvh overflow-y-scroll px-1 text-[#333333] text-[14px] pb-4 font-extrabold"
    >
        <div v-if="myGivenGiftList.length">
            <div
                class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between font-extrabold"
            >
                <div class="flex-1 basis-5">時間</div>
                <div class="flex-1 basis-10">暱稱</div>
                <div class="flex-1 basis-10">分數</div>
                <div class="flex-1">狀態</div>
            </div>
            <div
                v-for="(item, index) in myGivenGiftList"
                :key="index"
                class="mb-1 text-center mx-auto flex justify-between items-center px-2"
            >
                <div class="flex-1 basis-5">
                    {{ format(item.time, 'yyyy-MM-dd HH:mm:ss') }}
                </div>
                <div class="flex-1 basis-10">{{ item.reciverName }}</div>
                <div class="flex-1 basis-10">
                    {{ formatWithCommas(item.amount, 0) }}
                </div>
                <div class="flex-1 text-[13px]">
                    <span
                        class="text-sm bg-gradient-to-b from-[#DE853C] to-[#982300] px-4 py-2 rounded-[100px] text-white"
                        v-if="item.status === constant.GiftState.Pending"
                    >
                        待玩家接收
                    </span>
                    <button
                        v-else-if="
                            item.isExpired &&
                            item.status === constant.GiftState.Expired
                        "
                        type="button"
                        class="text-sm bg-gradient-to-b from-[#DE853C] to-[#982300] px-4 py-2 rounded-[100px] text-white"
                        @click="confirmRecover(item.id)"
                    >
                        收回
                    </button>
                    <span
                        v-else-if="item.status === constant.GiftState.Recycled"
                    >
                        已收回
                    </span>
                    <span v-else>已送出</span>
                </div>
            </div>
        </div>
        <div v-else class="h-full flex justify-center items-center">
            <span class="mb-20 text-[#7D523D]">目前尚未有紀錄</span>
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
        background-image: linear-gradient(
            to right,
            #d3c89700,
            #c19b87,
            #fffae200
        );
    }
}
</style>
