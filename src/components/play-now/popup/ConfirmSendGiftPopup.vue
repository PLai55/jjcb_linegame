<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { showReminder } from './popupService';
import constant from '@/utils/constant';
import { give } from '@/api/gift';
import { formatWithCommas } from '@/utils/common';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const props = defineProps({
    sendInfo: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['refresh']);
const { updateCoin } = useUserInfoStore();

const isOpen = defineModel();

const send = async () => {
    try {
        showLoading();
        const result = await give({
            amount_pay: props.sendInfo.giftAmount * 1,
            nickname: props.sendInfo.receiver
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('贈禮成功！').then(async () => {
                emit('refresh');
                isOpen.value = false;
            });
        }
    } catch (error) {
        console.error(error);
        if (
            error.response.data.code ===
            constant.ResponseCode.ErrorCodeUserAmountNotEnough
        ) {
            await showReminder('持有分數不足');
            return;
        }
    } finally {
        hideLoading();
    }
};
</script>
<template>
    <BasePopup :title="'贈禮確認'" v-model="isOpen" @close="isOpen = false">
        <template #content>
            <form class="w-full flex flex-col gap-y-4 p-4 text-white">
                <div class="flex justify-between items-center">
                    <label>收禮玩家</label>
                    <span>{{ sendInfo.receiver }}</span>
                </div>
                <hr />
                <div class="flex justify-between items-center">
                    <label>贈送寶幣</label>
                    <span>{{ formatWithCommas(sendInfo.giftAmount) }}</span>
                </div>
                <hr />
                <div class="flex justify-between items-center">
                    <label>手續費</label>
                    <span>{{ formatWithCommas(sendInfo.fee) }}</span>
                </div>
            </form>
        </template>
        <template #footer>
            <div class="w-2/3 mx-auto flex items-center justify-between py-4">
                <GenericBtn
                    :size="'mini'"
                    :color="'red'"
                    :text="'取消'"
                    :btn-fn="
                        () => {
                            isOpen = false;
                        }
                    "
                />
                <GenericBtn
                    :size="'mini'"
                    :color="'green'"
                    :text="'確認'"
                    :btn-fn="send"
                />
            </div>
        </template>
    </BasePopup>
</template>
