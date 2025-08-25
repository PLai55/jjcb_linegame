<script setup>
import { useChatUtils } from '@/composables/useChatUtils';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { computed, onMounted, ref, useTemplateRef, watch, nextTick } from 'vue';

import { useAvatarStore } from '@/stores/useAvatarStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { storeToRefs } from 'pinia';

const chatStore = useChatServiceStore();
const uStore = useUserInfoStore();

const emit = defineEmits(['startPrivateChat']);

const { isMuted, errorMessage, isFirstLoad, isConnected } =
    storeToRefs(chatStore);
const { scrollToBottom, isSelf } = useChatUtils();
const { getAvatar } = useAvatarStore();
const { isAlreadyFriend, addFriend } = useFriendStore();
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

const showUserOptions = (index) => {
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
    showFriendPopup.value = false;
    activeIndex.value = null;
};

// 開始私聊
const startPrivateChat = (friend) => {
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
            class="chat-container p-3"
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
                                        class="w-[60px] px-2 py-2 text-sm hover:bg-gray-100 absolute -bottom-[4.5rem] left-0 bg-gradient-to-b from-[#F8EADA] to-[#E7CCB0] text-[#333333] rounded-[8px]"
                                        @click="startPrivateChat(message)"
                                    >
                                        私訊
                                    </button>
                                    <button
                                        v-if="
                                            !isAlreadyFriend(
                                                message.sender_id
                                            ) && isEnabledPrivateMessage
                                        "
                                        class="w-[60px] px-2 py-2 text-sm hover:bg-gray-100 absolute top-[100%] left-0 bg-gradient-to-b from-[#F8EADA] to-[#E7CCB0] text-[#333333] rounded-[8px]"
                                        @click="addFriend(message)"
                                    >
                                        加好友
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
                    class="flex-1 px-2 py-1 rounded border"
                    maxlength="50"
                    :disabled="!chatStore.isConnected"
                    @keyup.enter="sendPublicMessage"
                />
                <input
                    type="text"
                    v-else
                    class="flex-1 px-2 py-1 rounded border"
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
<style scoped>
.input-area {
    min-height: 56px;
    input[type='text'] {
        flex: 1;
        padding: 10px 12px;
        border-radius: 20px;
        font-size: 16px;
        outline: none;
        appearance: none;
    }
    button {
        min-width: 64px;
        flex-shrink: 0;
    }
}
</style>
