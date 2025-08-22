<script setup>
import { list, recycle } from '@/api/gift';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { onMounted, ref, nextTick } from 'vue';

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

    // await nextTick(() => {
    //     let giftInfoBoard = document.querySelector('.gift-info-board');
    //     const windowHeight = window.innerHeight;
    //     let currentMaxHeight;
    //     if (windowHeight <= 855 && windowHeight >= 745) {
    //         currentMaxHeight = '55vh';
    //     } else if (windowHeight < 745) {
    //         currentMaxHeight = '45vh';
    //     } else if (windowHeight > 855) {
    //         currentMaxHeight = '60vh';
    //     }
    //     giftInfoBoard.style.maxHeight = currentMaxHeight;
    // });
});
</script>

<template>
    <div
        class="w-full mt-6 px-1 text-[#7D523D] text-[14px] pb-4 font-extrabold"
    >
        <div
            class="title pb-1 mb-2 text-center mx-auto flex justify-between font-extrabold text-[#333333] w-[90%]"
        >
            <div class="flex-1 basis-5">時間</div>
            <div class="flex-1 basis-8">暱稱</div>
            <div class="flex-1 basis-8">分數</div>
            <div class="flex-1">狀態</div>
        </div>
        <div
            v-if="myGivenGiftList.length"
            class="overflow-auto gift-info-board"
        >
            <div
                v-for="(item, index) in myGivenGiftList"
                :key="index"
                class="mb-1 text-center w-full flex justify-between items-center px-2 max-h-[60vh] overflow-auto sm:h-auto text-[13px] tracking-normal min-[500px]:text-[15px]"
            >
                <div class="flex-1 basis-6">
                    {{ format(item.time, 'yyyy-MM-dd HH:mm:ss') }}
                </div>
                <div class="flex-1 basis-8">{{ item.reciverName }}</div>
                <div class="flex-1 basis-8">
                    {{ formatWithCommas(item.amount, 0) }}
                </div>
                <div class="flex-1 text-[13px] text-[#7D523D] basis-2">
                    <span
                        class="text-sm"
                        v-if="item.status === constant.GiftState.Pending"
                    >
                        待接收
                    </span>
                    <button
                        v-else-if="
                            item.isExpired &&
                            item.status === constant.GiftState.Expired
                        "
                        type="button"
                        class="text-sm bg-gradient-to-b from-[#DE853C] to-[#982300] px-[15px] py-[5px] rounded-[100px] text-white"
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
