<script setup>
import { list, receive } from '@/api/gift';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';
import { format } from 'date-fns';
import { onMounted, ref } from 'vue';

const { updateCoin } = useUserInfoStore();
const { showReminder } = useReminderPopup();

const myReceivedGiftList = ref([]);
const getGiftList = async () => {
    try {
        showLoading();
        const result = await list({
            type: 'received'
        });

        const { data } = result.data;
        const recivedList =
            data
                ?.map((d) => {
                    return {
                        id: d.id,
                        time: d.send_time,
                        giverName: d.giver_nickname,
                        amount: d.gift_content.amount_pay,
                        status: d.status,
                        isExpired: d.is_expired
                    };
                })
                .sort((a, b) => new Date(b.time) - new Date(a.time)) || [];

        myReceivedGiftList.value = recivedList;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const confirmReceive = async (id) => {
    setSound(normalBtnSound, isSoundsOpen);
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
        class="w-full mt-6 px-1 text-[#333333] text-[14px] pb-4 font-extrabold"
    >
        <div
            class="title pb-1 mb-2 text-center w-full mx-auto flex justify-between"
        >
            <div class="flex-1 basis-6">時間</div>
            <div class="flex-1 basis-8">暱稱</div>
            <div class="flex-1 basis-8">分數</div>
            <div class="flex-1 basis-2">狀態</div>
        </div>
        <div
            v-if="myReceivedGiftList.length"
            class="overflow-auto gift-info-board h-[101%]"
        >
            <div
                v-for="(item, index) in myReceivedGiftList"
                :key="index"
                class="mb-1 text-center w-full flex justify-between items-center max-h-[60vh] sm:h-auto text-[13px] tracking-normal min-[500px]:text-[15px] text-[#7D523D]"
            >
                <div class="flex-1 basis-6">
                    {{ format(item.time, 'yyyy-MM-dd HH:mm:ss') }}
                </div>
                <div class="flex-1 basis-8">{{ item.giverName }}</div>
                <div class="flex-1 basis-8">
                    {{ formatWithCommas(item.amount, 0) }}
                </div>
                <div class="flex-1 text-[13px] text-[#7D523D] basis-2">
                    <button
                        v-if="item.status === 'pending'"
                        type="button"
                        class="text-[12px] bg-gradient-to-b from-[#DE853C] to-[#982300] px-[10px] py-[5px] rounded-[100px] text-white min-[420px]:px-4 min-[400px]:py-2 receive-btn"
                        @click="confirmReceive(item.id)"
                    >
                        待接收
                    </button>
                    <span
                        v-else-if="
                            item.status === constant.GiftState.Recycled &&
                            !item.isExpired
                        "
                    >
                        已退回
                    </span>
                    <span v-else-if="item.isExpired">已過期</span>
                    <span v-else>已接收</span>
                </div>
            </div>
        </div>
        <div class="h-full flex justify-center items-center" v-else>
            <span class="mb-20 text-[#999999]">目前尚未有紀錄</span>
        </div>
    </div>
</template>

<style scoped>
.gift-info-board {
    max-height: calc(100vh - 300px);
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}

.receive-btn {
    box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.25);
}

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
