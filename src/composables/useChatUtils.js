import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { nextTick } from 'vue';

export function useChatUtils() {
    const userStore = useUserInfoStore();

    const scrollToBottom = (el) => {
        setTimeout(() => {
            nextTick(() => {
                if (el) {
                    el.scrollTop = el.scrollHeight - el.clientHeight;
                }
            });
        }, 100);
    };

    // 判斷是否為自己
    const isSelf = (msg) => {
        return msg.sender_name === userStore.officialProfile.nickName;
    };

    return {
        isSelf,
        scrollToBottom
    };
}
