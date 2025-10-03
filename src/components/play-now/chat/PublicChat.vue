<script setup>
import { useChatUtils } from '@/composables/useChatUtils';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { computed, onMounted, ref, useTemplateRef, watch, nextTick } from 'vue';

import { useAvatarStore } from '@/stores/useAvatarStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { storeToRefs } from 'pinia';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const chatStore = useChatServiceStore();
const uStore = useUserInfoStore();

const emit = defineEmits(['startPrivateChat']);

const { isMuted, errorMessage, isFirstLoad, isConnected } =
    storeToRefs(chatStore);
const { scrollToBottom, isSelf } = useChatUtils();
const { getAvatar } = useAvatarStore();
const {
    isAlreadyFriend,
    addFriend,
    isWaitToBeConfirmFriend,
    isWaitConfirmFriend
} = useFriendStore();
const messagesContainerRef = useTemplateRef('messagesContainerRef');
const newMessage = ref('');
const showFriendPopup = ref(false);
const activeIndex = ref(null);

const popupPosition = ref({});
// 取得公頻訊息
const publicMessages = computed(() => {
    return chatStore.messages.publicChannel;
});

const isEnabledPrivateMessage = computed(() => {
    const myVipLevel = uStore.getVIPLevel();

    return myVipLevel >= 2;
});

// 發送公頻訊息
const sendPublicMessage = () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (newMessage.value.length === 0 || newMessage.value.trim() === '') {
        newMessage.value = '';
        return;
    }
    const payload = {
        id: 'cwct_sayto',
        payload: JSON.stringify({
            channel_id: 'publicChannel',
            t: 'message',
            m: newMessage.value
        })
    };
    chatStore.sendMessage(payload);
    newMessage.value = '';
};

const handleAddFriend = async (friend) => {
    setSound(normalBtnSound, isSoundsOpen);
    await addFriend(friend);
};

const isAddableFriend = (id) => {
    return (
        !isAlreadyFriend(id) &&
        !isWaitToBeConfirmFriend(id) &&
        !isWaitConfirmFriend(id) &&
        isEnabledPrivateMessage.value
    );
};

const showUserOptions = (index) => {
    setSound(normalBtnSound, isSoundsOpen);
    showFriendPopup.value = !showFriendPopup.value;
    activeIndex.value = index;

    const avatar = event.currentTarget;
    const rect = avatar.getBoundingClientRect();

    popupPosition.value = {
        top: `${rect.bottom + window.scrollY}px`,
        left: `${rect.left + window.scrollX}px`
    };
};

const closeUserOptions = () => {
    if (showFriendPopup.value) setSound(closeSound, isSoundsOpen);
    showFriendPopup.value = false;
    activeIndex.value = null;
};

// 開始私聊
const startPrivateChat = (friend) => {
    setSound(normalBtnSound, isSoundsOpen);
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

const getHistoryPubilcMessage = () => {
    try {
        const msgData = {
            id: 'CWCT_PUBLICCHAT',
            payload: ''
        };

        chatStore.sendMessage(msgData);
    } catch (error) {
        console.log(error);
    }
};

watch(
    () => publicMessages.value.length,
    () => {
        scrollToBottom(messagesContainerRef.value);
    }
);

watch(
    () => [isFirstLoad.value, isConnected.value],
    ([firstLoad, connected]) => {
        if (firstLoad && connected) {
            getHistoryPubilcMessage();
            isFirstLoad.value = false;
        }
    },
    { immediate: true }
);

onMounted(async () => {
    scrollToBottom(messagesContainerRef.value);
    await nextTick();
    const chatContainer = document.querySelector('.chat-container ');
    chatContainer.addEventListener('scroll', () => {
        showFriendPopup.value = false;
    });
});
</script>
<template>
    <div class="public-content">
        <!-- 公頻訊息列表 -->

        <div
            ref="messagesContainerRef"
            class="chat-container p-3 overflow-auto"
            @click="closeUserOptions"
        >
            <div
                v-for="(message, index) in publicMessages"
                :key="`msgIndex__${index}`"
                class="message-wrapper flex-col p-1"
                :class="{
                    'justify-end': isSelf(message)
                }"
            >
                <div
                    class="msg-frame flex flex-col"
                    :class="{ 'ml-auto': isSelf(message) }"
                >
                    <div
                        class="flex flex-row justify-around items-center"
                        :class="{
                            ' flex-row-reverse': !isSelf(message)
                        }"
                    >
                        <div
                            class="flex flex-col w-full"
                            :class="[
                                isSelf(message) ? 'items-end' : 'items-start'
                            ]"
                        >
                            <span class="text-xs text-[#333333] font-[400]">
                                {{ message.sender_name }}
                            </span>
                            <div
                                class="bg-[#7F6A60] text-white rounded-xl py-1.5 px-2.5 max-w-60 break-all text-left"
                            >
                                <span class="">
                                    {{ message.m }}
                                </span>
                            </div>
                        </div>
                        <div class="relative">
                            <div
                                class="bg-gray-400 rounded-full text-coffee font-bold flex justify-center items-center w-12 h-12"
                                :class="[
                                    isSelf(message)
                                        ? 'ml-1'
                                        : 'mr-1 cursor-pointer'
                                ]"
                                @click.stop="showUserOptions(index)"
                            >
                                <img
                                    :src="
                                        getAvatar(
                                            message.sender_seq_id,
                                            message.sender_avatar
                                        )
                                    "
                                    alt="頭像"
                                    class="w-12 h-12 rounded-full object-cover"
                                />
                            </div>
                            <Teleport to="body">
                                <div
                                    v-show="
                                        showFriendPopup &&
                                        !isSelf(message) &&
                                        activeIndex === index
                                    "
                                    class="friend-popup flex flex-col items-center w-20 bg-white absolute rounded shadow-lg z-50"
                                    :style="popupPosition"
                                >
                                    <button
                                        v-if="
                                            isAddableFriend(message.sender_id)
                                        "
                                        class="w-[60px] px-2 py-2 text-sm hover:bg-[#E36D3A] bg-[#A07A6A] absolute -bottom-[4.5rem] text-white left-0 rounded-[8px]"
                                        @click="handleAddFriend(message)"
                                    >
                                        加好友
                                    </button>
                                    <button
                                        class="w-[60px] px-2 py-2 text-sm bg-[#A07A6A] hover:bg-[#E36D3A] absolute top-[100%] left-0 text-white rounded-[8px]"
                                        @click="startPrivateChat(message)"
                                    >
                                        私訊
                                    </button>
                                </div>
                            </Teleport>
                        </div>
                    </div>

                    <div
                        class="text-[10px] mt-1 text-[#7D523D]"
                        :class="[isSelf(message) ? 'text-right' : 'text-left']"
                    >
                        {{ new Date(message.timstamp).toLocaleString() }}
                    </div>
                </div>
            </div>
        </div>

        <!-- 輸入框 -->
        <div class="mt-2 flex gap-2 input-box">
            <div class="input-area">
                <input
                    v-if="!isMuted"
                    v-model="newMessage"
                    type="text"
                    placeholder="輸入訊息..."
                    maxlength="50"
                    :disabled="!chatStore.isConnected"
                    @keyup.enter="sendPublicMessage"
                />
                <input
                    type="text"
                    v-else
                    disabled
                    :placeholder="errorMessage"
                />
                <button
                    @click="sendPublicMessage"
                    :disabled="
                        !chatStore.isConnected || !newMessage.trim() || isMuted
                    "
                >
                    送出
                </button>
            </div>
        </div>
    </div>
</template>
