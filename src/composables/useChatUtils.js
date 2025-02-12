import { ref, nextTick, onMounted, computed } from 'vue';
import { list } from '@/api/friend';
import constant from '@/utils/constant';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';

export function useChatUtils() {
    const userStore = useUserInfoStore();
    const friendList = ref([]);

    // 是否可使用私訊功能 VIP最少需要2
    const isPrivateChatEnabled = computed(() => {
        const { officialProfile } = storeToRefs(userStore);
        return officialProfile.value.vip >= 2;
    });

    const scrollToBottom = (el) => {
        setTimeout(() => {
            nextTick(() => {
                if (el) {
                    el.scrollTop = el.scrollHeight - el.clientHeight;
                }
            });
        }, 100);
    };

    const getNameToAvatar = (name) => {
        const firstChar = name.charAt(0);
        return firstChar;
    };

    // 檢查是否已經是好友
    const isAlreadyFriend = (id) => {
        return friendList.value.some(
            (f) =>
                f.sender_id === id && f.state === constant.FriendState.Approved
        );
    };

    const isWaitToBeConfirmFriend = (id) => {
        return friendList.value.some(
            (f) =>
                f.sender_id === id &&
                f.state === constant.FriendState.WaitToBeConfirm
        );
    };

    const isWaitConfirmFriend = (id) => {
        return friendList.value.some(
            (f) =>
                f.sender_id === id &&
                f.state === constant.FriendState.WaitConfirm
        );
    };

    // 判斷是否為自己
    const isSelf = (msg) => {
        return msg.sender_name === userStore.officialProfile.nickName;
    };

    const getFriendList = async () => {
        try {
            showLoading();
            const params = {
                page: 1, //預設從第1頁
                size: 10 //每頁10筆
            };
            const result = await list(params);

            const { code } = result.data;
            if (code === constant.ResponseCode.Success) {
                const list = result.data.data.map((f) => {
                    return {
                        sender_id: f.friend_user_id,
                        sender_name: f.friend_nickname,
                        ...f
                    };
                });
                friendList.value = list;
            }
        } catch (err) {
            console.error(err);
        } finally {
            hideLoading();
        }
    };

    onMounted(async () => {
        await getFriendList();
    });

    return {
        isPrivateChatEnabled,
        friendList,
        isSelf,
        scrollToBottom,
        getNameToAvatar,
        isAlreadyFriend,
        isWaitToBeConfirmFriend,
        isWaitConfirmFriend,
        getFriendList
    };
}
