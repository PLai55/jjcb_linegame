<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    onMounted,
    ref,
    nextTick,
    Teleport,
    watch
} from 'vue';
import AddFriendPopup from '../popup/AddFriendPopup.vue';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import {
    alertSound,
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const { getAvatar } = useAvatarStore();

const props = defineProps({
    navigateToPage: Function,
    setReturnable: Function,
    location: {
        type: String,
        default: 'lobby'
    }
});

const emit = defineEmits(['startPrivateChat', 'openPopupMidair']);

const { openPopup } = useDynamicPopup();
const { showReminder } = useReminderPopup();

const chatStore = useChatServiceStore();
const friendStore = useFriendStore();
const { isAlreadyFriend, getFriendList, removeFriend, confrimFriend } =
    friendStore;
const { friendList, newFriendList, approvedFriendList } =
    storeToRefs(friendStore);

const activeIndex = ref(null);
const showPopupMenu = ref(false);
const showFriendRequst = ref(false);
const isLastFriend = ref(false);

const toggleFriendRequst = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    showFriendRequst.value = !showFriendRequst.value;
};

// 是否可使用私訊功能 VIP最少需要2
const isPrivateChatEnabled = computed(() => {
    const { officialProfile } = storeToRefs(useUserInfoStore());
    return officialProfile.value.vip >= 2;
});

// 開始私聊
const startPrivateChat = async (friend) => {
    if (!isPrivateChatEnabled.value) {
        await showReminder('VIP等級不足').then(() => {
            emit(
                'openPopupMidair',
                'VIP',
                defineAsyncComponent(
                    () => import('@/components/play-now/vip/VipInfo.vue')
                ),
                null
            );
        });
        return;
    }

    if (friend.friend_vip < 2) {
        await showReminder('好友VIP等級不足，無法接收私訊');
        return;
    }

    if (props.location === 'myProfile') {
        props.navigateToPage({
            title: '聊天',
            content: defineAsyncComponent(
                () => import('@/components/play-now/chat/Chat.vue')
            ),
            pageData: friend
        });
        props.setReturnable(true);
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
        console.error('發送訊息 錯誤：', error);
    }
};

const handleRemoveFriend = async (friend) => {
    setSound(closeSound, isSoundsOpen);
    await removeFriend(friend);
};

const showUserOptions = (id) => {
    activeIndex.value = id;
    showPopupMenu.value = true;
    isLastFriend.value =
        id ===
        approvedFriendList.value[approvedFriendList.value.length - 1]
            .friend_user_seq_id;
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

watch(
    () => activeIndex.value,
    async () => {
        await nextTick(() => {
            const friendList = document.querySelector('.friend-list');
            if (showPopupMenu.value && isLastFriend.value) {
                friendList.scrollTo({
                    top: friendList.scrollHeight, // 捲到內容的最底
                    left: 110,
                    behavior: 'smooth'
                });
            }
        });
    }
);

onMounted(async () => {
    await getFriendList();
});
</script>

<template>
    <div class="content">
        <div class="flex justify-end pb-4">
            <GenericBtn
                size="small"
                :color="'newLightGreen'"
                text="加好友"
                :is-border-exist="true"
                :is-platinum-Btn="false"
                :btn-fn="
                    () => {
                        setSound(alertSound, isSoundsOpen);
                        openPopup(AddFriendPopup);
                    }
                "
            />
        </div>

        <div
            v-if="friendList.length"
            class="chat-container text-white rounded overflow-y-hidden gap-y-0"
            @click="closeUserOptions"
        >
            <template v-if="newFriendList.length">
                <NotificationDot
                    :class="{
                        'top-[3.4rem] -right-1 z-45': location !== 'chat',
                        'top-[7.4rem] -right-1': location === 'chat'
                    }"
                />
                <div
                    class="font-bold py-1 text-white bg-[#D77A68] cursor-pointer relative"
                    @click="toggleFriendRequst"
                >
                    新的好友邀請
                </div>
                <div
                    class="friend-requst-area px-1 min-h-[100px] min-[400px]:min-h-[80px]"
                    v-if="showFriendRequst"
                >
                    <div
                        v-for="friend in newFriendList"
                        class="flex items-center justify-between my-2 min-[400px]:mb-1 p-1"
                    >
                        <div class="flex items-center">
                            <img
                                :src="
                                    getAvatar(
                                        friend.friend_user_seq_id,
                                        friend.friend_avatar
                                    )
                                "
                                alt="avatar"
                                class="w-12 h-12 rounded-full mr-2 object-cover"
                            />
                            <div>
                                <div class="font-bold text-[#333333]">
                                    {{ friend.friend_nickname || '暱稱' }}
                                </div>
                                <div class="text-xs vip-level-title">
                                    VIP {{ friend.friend_vip || 0 }}
                                </div>
                            </div>
                        </div>
                        <div
                            class="flex ml-auto flex-col justify-end gap-y-1 min-[400px]:gap-x-2 min-[400px]:flex-row"
                        >
                            <button
                                type="button"
                                class="bg-gradient-to-b from-[#05B974] to-[#00894E] text-white w-[70px] h-[38px] rounded-[100px] text-[14px] club-btn-confirm"
                                @click="
                                    () => {
                                        setSound(alertSound, isSoundsOpen);
                                        confrimFriend(friend);
                                    }
                                "
                            >
                                確認
                            </button>
                            <button
                                type="button"
                                class="bg-gradient-to-b from-[#FE9A9A] to-[#E23B3E] text-whitep w-[70px] h-[38px] rounded-[100px] text-[14px] club-btn-delete"
                                @click="handleRemoveFriend(friend)"
                            >
                                刪除
                            </button>
                        </div>
                    </div>
                </div>
            </template>
            <p class="font-bold py-1 text-white bg-[#A59A91]">好友列表</p>
            <div class="px-1 friend-list" v-if="approvedFriendList.length">
                <div
                    v-for="(friend, index) in approvedFriendList"
                    :key="friend.friend_user_seq_id"
                    class="flex items-center justify-between p-1 rounded mb-3"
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
                                        friend.friend_user_seq_id,
                                        friend.friend_avatar
                                    )
                                "
                                alt="avatar"
                                class="w-12 h-12 rounded-full mr-2 object-cover"
                            />
                            <div class="">
                                <div class="font-bold text-[#333333]">
                                    {{ friend.friend_nickname }}
                                </div>
                                <div class="text-xs font-black vip-level-title">
                                    VIP{{ friend.friend_vip }}
                                </div>
                            </div>
                        </div>

                        <div
                            v-show="
                                showPopupMenu &&
                                activeIndex === friend.friend_user_seq_id
                            "
                            class="flex flex-col items-center w-15 rounded-[8px] absolute left-0 top-[100%] shadow-lg h-fit z-20"
                        >
                            <button
                                class="w-full px-4 py-2 text-sm bg-[#A07A6A] text-white rounded-[8px] hover:bg-[#E36D3A]"
                                type="button"
                                @click="startPrivateChat(friend)"
                            >
                                私訊
                            </button>
                            <!-- 需為好友，且有同意加入後才可以贈禮 -->
                            <button
                                v-if="
                                    isAlreadyFriend(friend.friend_user_id) &&
                                    friend.state ===
                                        constant.FriendState.Approved
                                "
                                class="w-full px-4 py-2 text-sm bg-[#A07A6A] text-white rounded-[8px] hover:bg-[#E36D3A]"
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
                            class="text-sm text-[#7D523D] ml-auto"
                        >
                            待對方確認
                        </span>
                        <button
                            class="ml-auto bg-gradient-to-b from-[#FE9A9A] to-[#E23B3E] w-[70px] h-[38px] rounded-[100px] text-white text-[14px]"
                            type="button"
                            @click.stop="
                                () => {
                                    setSound(closeSound, isSoundsOpen);
                                    removeFriend(friend);
                                }
                            "
                        >
                            刪除
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="text-[#333333] my">目前沒有好友</div>
    </div>
</template>
<style scoped>
.vip-level-title {
    letter-spacing: normal;
    font-size: 14px;
    font-weight: 900;
    text-align: start;
    background: linear-gradient(to bottom, #ce7d36, #884900);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    /* 可選的支援其他瀏覽器（非必要） */
    background-clip: text;
    color: transparent;
}
.friend-requst-area {
    max-height: 200px;
    overflow: auto;
    scroll-behavior: smooth;
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
</style>
