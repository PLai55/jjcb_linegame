import { formatWithCommas } from '@/utils/common';
import { ref } from 'vue';

export function useMailUtils() {
    const receiveMessages = ref([]);

    function hasAttacheds(mail) {
        return (
            mail.attacheds.find(
                (attched) =>
                    attched.amount_pay !== 0 || attched.amount_free !== 0
            ) && !mail.isRead
        );
    }

    function parseReceiveMessage(attacheds) {
        const attachedArray = attacheds;
        let messages = [];

        attachedArray.forEach((attached) => {
            if (attached.amount_pay !== 0) {
                messages.push(
                    `寶幣 x ${formatWithCommas(attached.amount_pay, 0)}`
                );
            }
            if (attached.amount_free !== 0) {
                messages.push(
                    `幸運幣 x ${formatWithCommas(attached.amount_free, 0)}`
                );
            }
        });

        receiveMessages.value = messages;
    }

    return {
        hasAttacheds,
        parseReceiveMessage,
        receiveMessages
    };
}
