<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import MailItem from './MailItem.vue';
import { showReminder } from '../popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { onMounted, reactive, ref } from 'vue';
import MailContent from '@/components/play-now/mail/MailContent.vue';
import Divider from '@/components/play-now/other/Divider.vue';
import { list, read, del } from '@/api/mail';
import Pagination from '@/components/visuals/Pagination.vue';
import { format } from 'date-fns';
import { useMailUtils } from '@/composables/useMailUtils';
import constant from '@/utils/constant';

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

const mailList = ref([]);
const handleMailId = ref('');

// 彈窗
const isShowMailContent = ref(false);

const pageInfo = reactive({
    page: 1,
    pageSize: 10,
    total: 0
});

async function confimrDeleteAll() {
    try {
        await showReminder('確定要刪除所有已讀信件？').then(async () => {
            showLoading();

            const mailIds = mailList.value.reduce((ids, mail) => {
                if (mail.isRead) ids.push(mail.id);
                return ids;
            }, []);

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
    try {
        await showReminder('確定要領取所有信件？').then(async () => {
            showLoading();

            const attachedMailList = mailList.value.filter(
                (mail) => !mail.isReceive && hasAttacheds(mail)
            );

            console.log(attachedMailList);
        });
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

function openMail(id) {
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

        if (!mails.length) {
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

onMounted(async () => {
    await getMailList();
});
</script>
<template>
    <div class="px-4 pt-6 flex flex-col h-80dvh">
        <template v-if="mailList.length">
            <div class="h-full py-1 flex flex-col gap-y-1.5 overflow-y-auto">
                <MailItem
                    v-for="mail in mailList"
                    :key="mail.id"
                    :content="mail"
                    @click="openMail(mail.id)"
                />
            </div>
            <div class="sticky bottom-0 mt-auto pt-2">
                <!-- <Pagination /> -->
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
    <MailContent
        v-model="isShowMailContent"
        :mail-id="handleMailId"
        @refresh-mail-list="getMailList"
    />
</template>
