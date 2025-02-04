<script setup>
import { computed, ref } from 'vue';
import { del, confrim } from '@/api/v1/friend';
import { useChatUtils } from '@/composables/useChatUtils';
import { useAvatar } from '@/vue-hooks/useAvatar_new';
import constant from '@/utils/constant';
import GenericBtn from '../data-entry/buttons/GenericBtn.vue';
import BasePopup from '../popup/BasePopup.vue';

const { getAvatar } = useAvatar();
const { getFriendList, friendList } = useChatUtils();

const isAddNewFriendShow = ref(false);

const newFriendList = computed(() => {
    return friendList.value.filter(
        (friend) => friend.state === constant.FriendState.WaitConfirm
    );
});

const approvedFriendList = computed(() => {
    return friendList.value.filter(
        (friend) =>
            friend.state === constant.FriendState.Approved ||
            friend.state === constant.FriendState.Pending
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
    const sure = confirm(`確定要刪除好友 ${friend.friend_nickname} 嗎？`);
    if (!sure) return;
    try {
        const result = await del({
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

const openAddFriend = () => {
    isAddNewFriendShow.value = true;
    // console.log('openAddFriend');
    // emit(
    //     'openPopupMidair',
    //     '新增好友',
    //     defineAsyncComponent(
    //         () => import('@/views/play-now/lobby/nav-views/chat/AddFriend.vue')
    //     ),
    //     {
    //         onFriendAdded: () => refreshFriendsList()
    //     }
    // );
};
</script>

<template>
    <div class="content">
        <div class="flex justify-end py-2">
            <GenericBtn
                size="small"
                color="green"
                text="加好友"
                @click="openAddFriend"
            />
        </div>

        <div
            v-if="friendList.length"
            class="chat-container text-white rounded overflow-y-auto"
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
                                :src="getAvatar(friend.friend_user_seq_id)"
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
                        :key="friend.friend_user_id"
                        class="flex items-center justify-between mb-3 p-1 rounded"
                    >
                        <div class="flex items-center">
                            <img
                                :src="getAvatar(friend.friend_user_seq_id)"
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
                        <div class="flex items-center gap-x-2">
                            <span
                                v-if="
                                    friend.state ===
                                    constant.FriendState.Pending
                                "
                                class="text-sm text-gray-400 ml-auto"
                            >
                                等待對方確認
                            </span>
                            <button
                                class="ml-auto bg-red-500 text-white px-2 py-1 rounded"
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
    <BasePopup :title="'新增好友'" v-model="isAddNewFriendShow">
        <template #content>
            <div class="flex flex-col items-center gap-y-4 mb-8">
                <input
                    type="text"
                    class="text-center px-4 py-2 rounded-md text-[#877191] bg-[#d5c1e4]"
                    placeholder="請輸入暱稱搜尋"
                />
                <GenericBtn
                    size="small"
                    color="green"
                    text="確定"
                    @click="openAddFriend"
                />
            </div>
        </template>
    </BasePopup>
</template>

<style scoped>
/* 同樣可以用 Tailwind */
</style>
