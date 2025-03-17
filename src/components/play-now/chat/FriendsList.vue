<script setup>
import { add, confrim, del } from '@/api/friend';
import { search } from '@/api/member';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { showReminder } from '@/components/play-now/popup/popupService';
import { useAvatar } from '@/composables/useAvatar';
import { useChatUtils } from '@/composables/useChatUtils';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { computed, defineAsyncComponent, ref } from 'vue';
const { getAvatar } = useAvatar();
const {
    getFriendList,
    friendList,
    isAlreadyFriend,
    isWaitToBeConfirmFriend,
    isWaitConfirmFriend,
    isPrivateChatEnabled
} = useChatUtils();

const props = defineProps({
    navigateToPage: Function,
    setReturnable: Function
});

const emit = defineEmits(['startPrivateChat', 'openPopupMidair']);

const chatStore = useChatServiceStore();

const isAddNewFriendShow = ref(false);
const searchExecuted = ref(false);
const searchName = ref('');
const searchList = ref([]);
const errorMsg = ref('');
const activeIndex = ref(null);
const showPopupMenu = ref(false);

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

// 確認好友邀請
const confrimFriend = async (friend) => {
    try {
        const result = await confrim({
            target_nickname: friend.friend_nickname,
            target_user_id: friend.friend_user_id
        });
        if (result.data.code === constant.ResponseCode.Success) {
            getFriendList();
        }
    } catch (err) {
        console.error(err);
    }
};

// 刪除好友
const removeFriend = async (friend) => {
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
};

const searchUser = async () => {
    if (!searchName.value) {
        errorMsg.value = '請輸入暱稱';
        return;
    }
    try {
        showLoading();
        errorMsg.value = '';
        const result = await search({
            nickname: searchName.value
        });

        const { code, data } = result.data;
        if (code !== constant.ResponseCode.Success) {
            showReminder('搜尋失敗');
            return;
        }

        if (data.length) {
            const { officialProfile } = useUserInfoStore();
            const list = data.map((d) => {
                return {
                    ...d,
                    isSelf: officialProfile.userId === d.user_id
                };
            });
            searchList.value = list;
        }

        searchExecuted.value = true;
    } catch (err) {
        showReminder('搜尋失敗');
    } finally {
        searchName.value = '';
        hideLoading();
    }
};

const addFriend = async (traget) => {
    try {
        showLoading();
        const result = await add({
            target_nickname: traget.nickname,
            target_user_id: traget.user_id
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
};

// 開始私聊
const startPrivateChat = async (friend) => {
    if (!isPrivateChatEnabled.value) {
        await showReminder('VIP等級不足').then(() => {
            emit('openPopupMidair');
        });
        return;
    }

    if (friend.friend_vip < 2) {
        await showReminder('好友VIP等級不足，無法接收私訊');
        return;
    }

    try {
        const msgData = {
            id: 'cwct_inviteto',
            payload: JSON.stringify({
                receiver_id: friend.sender_id
            })
        };

        chatStore.sendMessage(msgData);
        emit('startPrivateChat', friend);
    } catch (error) {
        console.log('發送訊息 錯誤：', error);
    }
};

const showUserOptions = (id) => {
    activeIndex.value = id;
    showPopupMenu.value = true;
};

const closeUserOptions = () => {
    activeIndex.value = null;
    showPopupMenu.value = false;
};

const goSendGiftPage = (friend) => {
    props.navigateToPage({
        title: '贈禮',
        content: defineAsyncComponent(
            () => import('@/components/play-now/gift/Gift.vue')
        ),
        pageData: friend
    });
    props.setReturnable(true);
};

const closeAddFriendPop = () => {
    searchList.value = [];
    searchExecuted.value = false;
    errorMsg.value = '';
    isAddNewFriendShow.value = false;
};
</script>

<template>
    <div class="content">
        <div class="flex justify-end py-2">
            <GenericBtn
                size="small"
                color="green"
                text="加好友"
                :btn-fn="() => (isAddNewFriendShow = true)"
            />
        </div>

        <div
            v-if="friendList.length"
            class="chat-container text-white rounded overflow-y-auto"
            @click="closeUserOptions"
        >
            <template v-if="newFriendList.length">
                <p class="font-bold py-1 text-stone-800 bg-gray-400">
                    新的好友邀請
                </p>
                <div class="px-3">
                    <div
                        v-for="friend in newFriendList"
                        class="flex items-center justify-between"
                    >
                        <div class="flex items-center">
                            <img
                                :src="
                                    getAvatar(
                                        friend.friend_avatar,
                                        friend.friend_user_seq_id
                                    )
                                "
                                alt="avatar"
                                class="w-12 h-12 rounded-full mr-2 object-cover"
                            />
                            <div class="">
                                <div class="font-bold">
                                    {{ friend.friend_nickname || '暱稱' }}
                                </div>
                                <div class="text-xs text-gray-400">
                                    VIP {{ friend.friend_vip || 0 }}
                                </div>
                            </div>
                        </div>
                        <div class="ml-auto flex gap-x-2">
                            <button
                                type="button"
                                class="bg-green-500 text-white px-3 py-1 rounded-lg"
                                @click="confrimFriend(friend)"
                            >
                                確認
                            </button>
                            <button
                                type="button"
                                class="bg-red-500 text-whitep px-3 py-1 rounded-lg"
                                @click="removeFriend(friend)"
                            >
                                刪除
                            </button>
                        </div>
                    </div>
                </div>
            </template>
            <template v-if="approvedFriendList.length">
                <p class="font-bold py-1 text-stone-800 bg-gray-400">
                    好友列表
                </p>
                <div class="px-1">
                    <div
                        v-for="friend in approvedFriendList"
                        :key="friend.friend_user_seq_id"
                        class="flex items-center justify-between mb-3 p-1 rounded"
                    >
                        <div class="relative">
                            <div
                                class="flex items-center cursor-pointer"
                                @click.stop="
                                    showUserOptions(friend.friend_user_seq_id)
                                "
                            >
                                <img
                                    :src="
                                        getAvatar(
                                            friend.friend_avatar,
                                            friend.friend_user_seq_id
                                        )
                                    "
                                    alt="avatar"
                                    class="w-12 h-12 rounded-full mr-2 object-cover"
                                />
                                <div class="">
                                    <div class="font-bold">
                                        {{ friend.friend_nickname }}
                                    </div>
                                    <div class="text-xs text-gray-400">
                                        VIP {{ friend.friend_vip }}
                                    </div>
                                </div>
                            </div>
                            <div
                                v-show="
                                    showPopupMenu &&
                                    activeIndex === friend.friend_user_seq_id
                                "
                                class="flex flex-col items-center w-20 bg-white absolute left-0 top-14 rounded shadow-lg z-20"
                            >
                                <button
                                    class="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                                    type="button"
                                    @click="startPrivateChat(friend)"
                                >
                                    私訊
                                </button>
                                <!-- 需為好友，且有同意加入後才可以贈禮 -->
                                <button
                                    v-if="
                                        isAlreadyFriend(
                                            friend.friend_user_id
                                        ) &&
                                        friend.state ===
                                            constant.FriendState.Approved
                                    "
                                    class="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                                    type="button"
                                    @click="goSendGiftPage(friend)"
                                >
                                    贈禮
                                </button>
                            </div>
                        </div>
                        <div class="flex items-center gap-x-2">
                            <span
                                v-if="
                                    friend.state ===
                                    constant.FriendState.WaitToBeConfirm
                                "
                                class="text-sm text-gray-400 ml-auto"
                            >
                                等待對方確認
                            </span>
                            <button
                                class="ml-auto bg-red-500 text-white px-2 py-1 rounded"
                                type="button"
                                @click.stop="removeFriend(friend)"
                            >
                                刪除
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </div>
        <div v-else class="text-white">目前沒有好友</div>
    </div>
    <BasePopup
        :title="'新增好友'"
        v-model="isAddNewFriendShow"
        @close="closeAddFriendPop"
    >
        <template #content>
            <div class="py-4">
                <div class="flex flex-col items-center gap-y-4 mb-8">
                    <div class="flex flex-col items-center">
                        <input
                            type="text"
                            class="text-center px-4 py-2 rounded-md text-[#877191] bg-[#d5c1e4]"
                            placeholder="請輸入暱稱搜尋"
                            v-model.trim="searchName"
                        />
                        <span
                            v-if="errorMsg"
                            class="text-red-500 font-bold text-sm"
                        >
                            {{ errorMsg }}
                        </span>
                    </div>
                    <GenericBtn
                        size="small"
                        color="green"
                        text="確定"
                        :btn-fn="searchUser"
                    />
                </div>
                <div
                    v-if="searchList.length"
                    class="flex flex-col gap-y-2 w-3/4 mx-auto"
                >
                    <div v-for="u in searchList" :key="u.user_seq_id" class="">
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-white">
                                {{ u.nickname }}
                            </span>
                            <span
                                v-if="isAlreadyFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                已是好友
                            </span>

                            <span
                                v-else-if="u.isSelf"
                                class="text-white text-sm"
                            >
                                自己
                            </span>
                            <span
                                v-else-if="isWaitToBeConfirmFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                等待對方確認
                            </span>
                            <span
                                v-else-if="isWaitConfirmFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                對方已發送邀請
                            </span>
                            <GenericBtn
                                v-else
                                size="small"
                                color="green"
                                text="加入好友"
                                @click="addFriend(u)"
                                :btn-fn="() => {}"
                            />
                        </div>
                    </div>
                </div>
                <div
                    v-if="searchExecuted && !searchList.length"
                    class="flex justify-center text-white"
                >
                    找不到玩家
                </div>
            </div>
        </template>
    </BasePopup>
</template>
