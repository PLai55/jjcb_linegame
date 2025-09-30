<script setup>
import { del, list, read } from '@/api/mail';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Pagination from '@/components/official/Pagination.vue';
import MailContent from '@/components/play-now/mail/MailContent.vue';
import Divider from '@/components/play-now/other/Divider.vue';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useMailUtils } from '@/composables/useMailUtils';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { onMounted, reactive, ref, watch } from 'vue';
import MailItem from './MailItem.vue';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

defineProps({
    activeTabProp: Number,
    openPopup: Function,
    navigateToPage: Function,
    setReturnable: Function,
    updateTitle: Function,
    pageData: Object
});

defineEmits(['openPopupMidair', 'close', 'emitParent']);

const { hasAttacheds } = useMailUtils();

const { updateUnReadMailCount, updateCoin } = useUserInfoStore();
const { openReceivePopup } = useDynamicPopup();
const { showReminder } = useReminderPopup();

const mailList = ref([]);
const handleMailId = ref('');
const receiveMailItems = ref([]);

// 彈窗
const isShowMailContent = ref(false);

const pageInfo = reactive({
    page: 1,
    pageSize: 10,
    total: 0
});

async function confimrDeleteAll() {
    setSound(closeSound, isSoundsOpen);
    try {
        await showReminder('確定要刪除所有已讀信件？').then(async () => {
            showLoading();

            const mailIds = mailList.value.reduce((ids, mail) => {
                if (mail.isRead) ids.push(mail.id);
                return ids;
            }, []);

            if (!mailIds.length) return;

            await del({
                mail_ids: mailIds
            });
            await getMailList();
        });
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

async function confirmReceiveAll() {
    setSound(normalBtnSound, isSoundsOpen);
    try {
        await showReminder('確定要領取所有信件？').then(async () => {
            showLoading();

            const attachedMailList = mailList.value.reduce((ids, mail) => {
                if (!mail.isReceive && hasAttacheds(mail)) ids.push(mail.id);
                return ids;
            }, []);

            const result = await read({
                mail_ids: attachedMailList
            });

            const { code, data } = result.data;
            if (code === constant.ResponseCode.Success) {
                if (data.received_rewards !== null) {
                    handleReceiveRewards(data.received_rewards);
                }
                updateUnReadMailCount(attachedMailList.length);
                await getMailList();
            }
        });
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

function handleReceiveRewards(rewards) {
    const rewardList = rewards.map(
        (reward) => Object.values(JSON.parse(reward.attacheds))[0]
    );
    receiveMailItems.value = rewardList;
    // isReceivePopup.value = true;
    openReceivePopup(receiveMailItems.value).then(async () => {
        await getMailList();
        await updateCoin();
    });
}

function openMail(id) {
    setSound(normalBtnSound, isSoundsOpen);
    handleMailId.value = id;
    isShowMailContent.value = true;
}

async function getMailList() {
    try {
        showLoading();
        const result = await list({
            page: pageInfo.page,
            page_size: pageInfo.pageSize
        });

        const { mails, total_count } = result.data.data;
        pageInfo.total = total_count;

        if (!mails) {
            mailList.value = [];
            return;
        }

        const mailListTemp = mails.map((mail) => {
            return {
                attacheds: JSON.parse(mail.attacheds),
                createTime: format(mail.create_time, 'MM-dd'),
                id: mail.id,
                isRead: mail.is_read,
                isReceive: mail.is_receive,
                title: mail.title
            };
        });
        mailList.value = mailListTemp;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

watch(
    () => pageInfo.page,
    async () => {
        await getMailList();
    }
);

onMounted(async () => {
    await getMailList();
});
</script>
<template>
    <div class="flex flex-col h-70dvh">
        <template v-if="mailList.length">
            <div class="h-full py-5 flex flex-col gap-y-1.5 overflow-y-auto">
                <MailItem
                    v-for="mail in mailList"
                    :key="mail.id"
                    :content="mail"
                    @click="openMail(mail.id)"
                />
            </div>
            <div class="sticky bottom-1 mt-auto pt-2 mb-5">
                <Pagination
                    :page-size="pageInfo.pageSize"
                    :total-length="pageInfo.total"
                    v-model="pageInfo.page"
                />
                <Divider />
                <div class="flex justify-around">
                    <GenericBtn
                        size="small"
                        color="newRed"
                        text="一鍵刪除"
                        :is-border-exist="true"
                        :btn-fn="confimrDeleteAll"
                    />
                    <GenericBtn
                        size="small"
                        color="newLightGreen"
                        text="一鍵領取"
                        :is-border-exist="true"
                        :btn-fn="confirmReceiveAll"
                    />
                </div>
            </div>
        </template>
        <template v-else>
            <div class="m-auto text-[#333333]">目前沒有任何信件</div>
        </template>
    </div>
    <MailContent
        v-model="isShowMailContent"
        :mail-id="handleMailId"
        @refresh-mail-list="getMailList"
        @receive-mail="handleReceiveRewards"
    />
</template>

<style scoped>
::-webkit-scrollbar {
    display: none;
}
</style>
