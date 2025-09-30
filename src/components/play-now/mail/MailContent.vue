<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import Divider from '@/components/play-now/other/Divider.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { computed, reactive, watch } from 'vue';
import { del, info, read } from '@/api/mail';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { useMailUtils } from '@/composables/useMailUtils';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useReminderPopup } from '@/composables/useReminderPopup';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const props = defineProps({
    mailId: {
        type: String,
        required: true
    }
});

const emit = defineEmits(['close', 'refreshMailList', 'receiveMail']);

const { hasAttacheds } = useMailUtils();
const { showReminder } = useReminderPopup();

const { updateUnReadMailCount } = useUserInfoStore();

const isOpen = defineModel();
const mailItem = reactive({
    attacheds: [],
    content: '',
    createTime: '',
    id: '',
    isRead: false,
    isRecive: false,
    title: '',
    type: ''
});

const attcheds = computed(() => {
    const iconMap = {
        payIcon: new URL(
            '@/assets/images/play-now/icon-coin-01.webp',
            import.meta.url
        ).href,
        freeIcon: new URL(
            '@/assets/images/play-now/icon-coin-02.webp',
            import.meta.url
        ).href
    };
    return mailItem.attacheds.flatMap((item) => {
        const results = [];
        if (item.amount_pay && item.amount_pay > 0) {
            results.push({
                amount: item.amount_pay,
                icon: iconMap.payIcon
            });
        }
        if (item.amount_free && item.amount_free > 0) {
            results.push({
                amount: item.amount_free,
                icon: iconMap.freeIcon
            });
        }
        return results;
    });
});

function formattedContent(content) {
    return content.replace(/獲得獎勵：｛(\d+)｝/g, (match, number) => {
        return `獲得獎勵：｛${formatWithCommas(number, 0)}｝`;
    });
}

async function confirmDelete() {
    setSound(closeSound, isSoundsOpen);
    try {
        await showReminder('確定要刪除信件？', {
            showCancel: true
        }).then(async () => {
            showLoading();
            await del({
                mail_ids: [mailItem.id]
            });

            emit('refreshMailList');
            isOpen.value = false;
        });
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

async function readMail() {
    if (mailItem.isRead || hasAttacheds(mailItem)) return;

    try {
        showLoading();
        const result = await read({
            mail_ids: [mailItem.id]
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            updateUnReadMailCount(1);
            emit('refreshMailList');
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

async function confirmReceiveAttcheds() {
    setSound(normalBtnSound, isSoundsOpen);
    try {
        showLoading();
        const result = await read({
            mail_ids: [mailItem.id]
        });

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            updateUnReadMailCount(1);
            emit('receiveMail', data.received_rewards);
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
        isOpen.value = false;
    }
}

async function getMailInfo(id) {
    try {
        showLoading();
        const result = await info({
            mail_id: id
        });

        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            mailItem.attacheds = JSON.parse(data.attacheds);
            mailItem.content = formattedContent(data.content);
            mailItem.createTime = format(data.create_time, 'MM-dd');
            mailItem.id = data.id;
            mailItem.isRead = data.is_read;
            mailItem.isRecive = data.is_receive;
            mailItem.title = data.title;
            mailItem.type = data.type;

            await readMail();
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

watch(
    () => isOpen.value,
    async (newValue) => {
        if (newValue && props.mailId !== '') {
            await getMailInfo(props.mailId);
        }
    }
);
</script>
<template>
    <BasePopup :title="'信件'" v-model="isOpen" :withCloseUI="true">
        <template #content>
            <div class="px-4 text-white">
                <div class="text-center font-bold text-[#333333]">
                    {{ mailItem.title }}
                </div>
                <div class="text-sm text-center text-[#7D523D] mt-3">
                    {{ mailItem.createTime }}
                </div>
                <Divider />
                <p
                    class="text-sm break-words min-h-full max-h-72 overflow-y-auto text-[#333333] text-center"
                    v-html="mailItem.content"
                ></p>
                <Divider />
                <div class="flex gap-x-2.5 overflow-x-auto">
                    <div
                        v-for="(item, index) in attcheds"
                        :key="`attached__${index}`"
                        class="flex flex-col items-center relative"
                        :class="{
                            'after:absolute after:w-10 after:h-10 after:bg-gray-800/30':
                                mailItem.isRecive
                        }"
                    >
                        <img
                            class="border-2 p-0.5 border-[#C69F89] w-10 h-10 relative"
                            :src="item.icon"
                            alt=""
                        />
                        <span
                            :class="[
                                mailItem.isRecive
                                    ? 'text-[#999999]'
                                    : 'text-[#7D523D]'
                            ]"
                        >
                            {{ formatWithCommas(item.amount, 0) }}
                        </span>
                    </div>
                </div>
            </div>
        </template>
        <template #footer>
            <div class="pb-10 pt-1 flex justify-center">
                <Divider />
                <!-- 如果無獎勵 顯示刪除， 有獎勵顯示領取 -->
                <GenericBtn
                    v-if="hasAttacheds(mailItem) && !mailItem.isRecive"
                    :size="'small'"
                    :text="'領取'"
                    :color="'newLightGreen'"
                    :is-border-exist="true"
                    :btn-fn="confirmReceiveAttcheds"
                />
                <GenericBtn
                    v-else
                    :size="'small'"
                    :text="'刪除'"
                    :color="'newRed'"
                    :is-border-exist="true"
                    :btn-fn="confirmDelete"
                />
            </div>
        </template>
    </BasePopup>
</template>
