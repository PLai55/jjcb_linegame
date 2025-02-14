<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import MailItem from './MailItem.vue';
import { showReminder } from '../popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { nextTick, ref, useTemplateRef } from 'vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import MailContent from '@/components/play-now/mail/MailContent.vue';
import Divider from '@/components/play-now/other/Divider.vue';
import ReceivePopup from '../popup/ReceivePopup.vue';

defineProps({
    activeTabProp: Number,
    openPopup: Function,
    navigateToPage: Function,
    setReturnable: Function,
    updateTitle: Function,
    pageData: Object
});

defineEmits(['openPopupMidair', 'close', 'emitParent']);

const mailList = ref([]);

// 彈窗
const isReceivePopup = ref(false);
const isShowMailContent = ref(false);

async function confimrDeleteAll() {
    await showReminder('確定要刪除所有已讀信件？').then(async () => {
        console.log('delete all');
    });
}

async function confirmReceiveAll() {
    await showReminder('確定要領取所有信件？').then(async () => {
        showLoading();

        setTimeout(() => {
            isReceivePopup.value = true;

            nextTick(() => {
                hideLoading();
            });
        }, 500);
    });
}

function openMail() {
    isShowMailContent.value = true;
}

function receiveMail() {
    setTimeout(() => {
        isReceivePopup.value = true;
    }, 500);
}
</script>
<template>
    <div class="px-4 pt-6 flex flex-col h-80dvh">
        <template v-if="!mailList.length">
            <div class="h-full py-1 flex flex-col gap-y-1.5 overflow-y-auto">
                <MailItem @click="openMail" />
            </div>
            <div class="sticky bottom-0 mt-auto">
                <Divider />
                <div class="flex justify-around">
                    <GenericBtn
                        size="small"
                        color="red"
                        text="一鍵刪除"
                        :btn-fn="confimrDeleteAll"
                    />
                    <GenericBtn
                        size="small"
                        color="green"
                        text="一鍵領取"
                        :btn-fn="confirmReceiveAll"
                    />
                </div>
            </div>
        </template>
        <template v-else>
            <div class="m-auto text-white">目前沒有任何信件</div>
        </template>
    </div>
    <MailContent v-model="isShowMailContent" @receive="receiveMail" />
    <ReceivePopup v-model="isReceivePopup" />
</template>
<style scoped></style>
