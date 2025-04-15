// import { list } from '@/api/friend';
import { list, add, del, confrim } from '@/api/friend';
import { showReminder } from '@/components/play-now/popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import constant from '@/utils/constant';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useFriendStore = defineStore('friend', () => {
    const friendList = ref([]);

    const newFriendList = computed(() => {
        return friendList.value.filter(
            (friend) => friend.state === constant.FriendState.WaitConfirm
        );
    });

    const approvedFriendList = computed(() => {
        return friendList.value.filter(
            (friend) =>
                friend.state === constant.FriendState.Approved ||
                friend.state === constant.FriendState.WaitToBeConfirm
        );
    });

    const approvedOnlyFriendList = computed(() => {
        return friendList.value.filter(
            (f) => f.state === constant.FriendState.Approved
        );
    });

    // 檢查是否已經是好友
    function isAlreadyFriend(id) {
        return friendList.value.some(
            (f) =>
                f.sender_id === id && f.state === constant.FriendState.Approved
        );
    }

    // 檢查是否是等待確認的好友
    function isWaitToBeConfirmFriend(id) {
        return friendList.value.some(
            (f) =>
                f.sender_id === id &&
                f.state === constant.FriendState.WaitToBeConfirm
        );
    }

    // 檢查是否是等待確認的好友（對方發送的請求）
    function isWaitConfirmFriend(id) {
        return friendList.value.some(
            (f) =>
                f.sender_id === id &&
                f.state === constant.FriendState.WaitConfirm
        );
    }

    async function addFriend(target) {
        try {
            // console.log(' Target 整包資料:', target);
            // console.log(
            //     'Sending add friend request with:',
            //     target.sender_name,
            //     target.sender_id
            // );

            // console.log('Add friend payload:', {
            //     target_nickname: target.sender_name,
            //     target_user_id: target.sender_id
            // });
            showLoading();

            const result = await add({
                // 因為target回傳結構不同,暫時先使用下面方式
                target_nickname: target.nickname || target.sender_name,
                target_user_id: target.user_id || target.sender_id
                // target_nickname: target.nickname,
                // target_user_id: target.user_id
                // target_nickname: target.sender_name,
                // target_user_id: target.sender_id
            });

            const { code } = result.data;
            if (code !== constant.ResponseCode.Success) {
                showReminder('加入失敗');
                return;
            }
            showReminder('加入成功');
            await getFriendList();
        } catch (error) {
            console.error('加入好友失敗:', error);
        } finally {
            hideLoading();
        }
    }

    // 取得好友列表
    async function getFriendList() {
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
    }

    // 確認好友邀請
    async function confrimFriend(friend) {
        try {
            const result = await confrim({
                target_nickname: friend.friend_nickname,
                target_user_id: friend.friend_user_id
            });
            if (result.data.code === constant.ResponseCode.Success) {
                await getFriendList();
            }
        } catch (err) {
            console.error(err);
        }
    }
    // 刪除好友
    async function removeFriend(friend) {
        await showReminder(`確定要刪除好友 ${friend.friend_nickname} 嗎？`, {
            showCancel: true
        }).then(async () => {
            try {
                showLoading();
                await del({
                    target_nickname: friend.friend_nickname,
                    target_user_id: friend.friend_user_id
                });
                await getFriendList();
            } catch (err) {
                console.error(err);
            } finally {
                hideLoading();
            }
        });
    }

    return {
        friendList,
        newFriendList,
        approvedFriendList,
        approvedOnlyFriendList,

        isAlreadyFriend,
        isWaitToBeConfirmFriend,
        isWaitConfirmFriend,
        getFriendList,
        confrimFriend,
        addFriend,
        removeFriend
    };
});
