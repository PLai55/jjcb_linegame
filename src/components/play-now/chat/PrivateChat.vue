<script setup>
import { useAvatar } from '@/composables/useAvatar';
import { useChatUtils } from '@/composables/useChatUtils';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { format, fromUnixTime, getTime, parseISO } from 'date-fns';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue';

const { isSelf, scrollToBottom } = useChatUtils();
const { getAvatar } = useAvatar();

const emit = defineEmits(['startPrivateChat']);
const props = defineProps({
    selectedUser: Object // 當前私聊的對象
});

const chatStore = useChatServiceStore();
const userStore = useUserInfoStore();

const { isAlreadyFriend, addFriend } = useFriendStore();
const { messages, currentPrivateMessage } = storeToRefs(chatStore);

const messagesContainerRef = useTemplateRef('messagesContainerRef');
const newMessage = ref('');
const showFriendPopup = ref(false);
const activeIndex = ref(null);

const page = ref(1);
const pageSize = ref(10);

const currentPrivateChat = computed({
    get() {
        return props.selectedUser;
    },
    set(val) {
        emit('startPrivateChat', val);
    }
});

// 取出「未知訊息」與「私頻列表」
const unknownMessagesList = computed(() => messages.value.unknownMessages);

const privateChannelList = computed(() => {
    return messages.value.privateChannel
        .map((item) => {
            const m = JSON.parse(item.last_msg);
            return {
                channel_id: item.channel_id,
                timestamp: getTime(parseISO(m.timstamp)), // 轉換為 Unix timestamp（毫秒）
                ...m
            };
        })
        .sort((a, b) => b.timestamp - a.timestamp);
});

// 私訊訊息
const privateMessages = computed(() => currentPrivateMessage.value.messages);

// 用來放要讀取的未讀訊息變數
const readUnknownMessageId = ref(null);

//確認陌生訊息;
const confirmNewMessage = (msg) => {
    // console.log(' confirmNewMessage 被呼叫:');
    // console.log(' msg 結構:', JSON.stringify(msg, null, 2));

    // 物件回傳名稱為timstamp因此先暫時這樣寫
    const messageId = msg.timestamp || msg.timstamp;
    // if (!messageId) {
    //     console.warn(' msg 缺少 timestamp，無法識別訊息');
    //     return;
    // }

    readUnknownMessageId.value = messageId;
    // console.log(' 設定 readUnknownMessageId:', readUnknownMessageId.value);

    currentPrivateChat.value = msg;
    currentPrivateMessage.value.isConfirm = true;
    const payload = {
        id: 'CWCT_CONFIRM_INVITE',
        payload: JSON.stringify({
            channel_id: msg.channel_id,
            sender_id: userStore.officialProfile.userId
        })
    };
    chatStore.sendMessage(payload);
};

// 打開私訊
const openPrivateChat = (channelObj) => {
    const payload = {
        id: 'CWCT_PRIVATECHATCONTENT',
        payload: JSON.stringify({
            channel_id: channelObj.channel_id,
            page: 1,
            page_size: 10
        })
    };
    chatStore.sendMessage(payload);
    currentPrivateChat.value = channelObj;
    currentPrivateMessage.value.isConfirm = true;
};

// 關閉私訊
const closePrivateChat = () => {
    // console.log(' closePrivateChat 開始執行');

    if (currentPrivateMessage.value.channelId) {
        const payload = {
            id: 'CWCT_LEAVETO',
            payload: JSON.stringify({
                channel_id: currentPrivateMessage.value.channelId
            })
        };
        chatStore.sendMessage(payload);
    }

    if (readUnknownMessageId.value) {
        // console.log(' 移除訊息 timestamp:', readUnknownMessageId.value);
        // messages.value.unknownMessages.forEach((msg) => {
        //     console.log(
        //         ' comparing:',
        //         msg.timestamp || msg.timstamp,
        //         '===',
        //         readUnknownMessageId.value,
        //         (msg.timestamp || msg.timstamp) === readUnknownMessageId.value
        //     );
        // });

        messages.value.unknownMessages = messages.value.unknownMessages.filter(
            (msg) =>
                (msg.timestamp || msg.timstamp) !== readUnknownMessageId.value
        );
    }

    newMessage.value = '';
    currentPrivateMessage.value.messages = [];
    currentPrivateChat.value = null;
    readUnknownMessageId.value = null;
    currentPrivateMessage.value.isConfirm = false;

    // 重新更新訊息列表
    getChatList();
};

// 送出私訊
const sendMessage = () => {
    const senderName = userStore.officialProfile.nickName;
    const senderId = userStore.officialProfile.userId;
    const payload = {
        id: 'cwct_sayto',
        payload: JSON.stringify({
            channel_id: currentPrivateMessage.value.channelId,
            sender_id: senderId,
            sender_name: senderName,
            t: 'message',
            m: newMessage.value
        })
    };
    chatStore.sendMessage(payload);
    newMessage.value = '';
};

const showUserOptions = (message, index) => {
    showFriendPopup.value = !showFriendPopup.value;
    activeIndex.value = index;
};

const closeUserOptions = () => {
    showFriendPopup.value = false;
    activeIndex.value = null;
};

const getPageData = (num) => {
    page.value = page.value + num;
    getChatList();
};

const getChatList = () => {
    const payload = {
        id: 'CWCT_PRIVATECHATLIST',
        payload: JSON.stringify({
            page: page.value,
            page_size: pageSize.value
        })
    };
    chatStore.sendMessage(payload);
};

watch(
    () => privateMessages.value.length,
    () => {
        scrollToBottom(messagesContainerRef.value);
    }
);

onMounted(() => {
    getChatList();
    scrollToBottom(messagesContainerRef.value);
});
</script>
<template>
    <div class="private-content">
        <!-- 若已選擇對象，顯示私訊對話 -->
        <div
            v-if="currentPrivateChat"
            ref="messagesContainerRef"
            class="chat-container text-white rounded overflow-y-auto"
            @click="closeUserOptions"
        >
            <!-- 標題 / 返回按鈕 -->
            <div
                class="flex items-center px-2 py-1 bg-gray-400 sticky top-0 z-10"
            >
                <button
                    class="bg-gray-800 text-white px-3 py-1 rounded mr-2"
                    @click="closePrivateChat"
                >
                    返回
                </button>
                <p class="font-bold text-white mx-auto">
                    {{ currentPrivateChat.sender_name }}
                </p>
            </div>

            <!-- 私訊訊息列表 -->
            <div class="px-2">
                <!-- <p
                    v-if="!currentPrivateMessage.isHistory"
                    class="text-sm text-gray-400 pb-1"
                >
                    {{
                        currentPrivateMessage.isConfirm
                            ? '對方已接受邀請 現在可以開始聊天'
                            : '對方尚未接受你的邀請 (不會收到你送出的訊息)'
                    }}
                </p> -->
                <p
                    v-if="!currentPrivateMessage.isHistory"
                    class="text-sm text-gray-400 pb-1"
                >
                    <template v-if="isSelf(currentPrivateChat)">
                        {{
                            currentPrivateMessage.isConfirm
                                ? '對方已接受邀請 現在可以開始聊天'
                                : '對方尚未接受你的邀請 (不會收到你送出的訊息)'
                        }}
                    </template>
                    <template v-else>
                        {{
                            currentPrivateMessage.isConfirm
                                ? '你已接受邀請 現在可以開始聊天'
                                : '對方尚未接受你的邀請 (不會收到你送出的訊息)'
                        }}
                    </template>
                </p>

                <div
                    v-for="(message, index) in privateMessages"
                    :key="index"
                    class="mb-3"
                    :class="{ 'text-right': message.isSelf }"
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
                                    isSelf(message)
                                        ? 'items-end'
                                        : 'items-start'
                                ]"
                            >
                                <span class="text-xs text-white font-bold">
                                    {{ message.sender_name }}
                                </span>
                                <div
                                    class="bg-[#e5ebff] text-coffee rounded-xl py-1.5 px-2.5 max-w-60 break-all text-left"
                                >
                                    <span>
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
                                    @click.stop="
                                        showUserOptions(message, index)
                                    "
                                >
                                    <img
                                        :src="
                                            getAvatar(
                                                message.sender_seq_id,
                                                message.sender_avatar
                                            )
                                        "
                                        alt="avatar"
                                        class="w-12 h-12 rounded-full object-cover"
                                    />
                                </div>
                                <div
                                    v-show="
                                        showFriendPopup &&
                                        !isSelf(message) &&
                                        activeIndex === index
                                    "
                                    class="friend-popup flex flex-col items-center w-20 bg-white absolute left-0 top-14 rounded shadow-lg z-50"
                                >
                                    <button
                                        v-if="
                                            !isAlreadyFriend(message.sender_id)
                                        "
                                        class="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                                        @click="addFriend(message)"
                                    >
                                        加好友
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div
                            class="text-[10px] mt-1 text-gray-400"
                            :class="[
                                isSelf(message) ? 'text-right' : 'text-left'
                            ]"
                        >
                            {{ new Date(message.timstamp).toLocaleString() }}
                        </div>
                    </div>
                </div>
                <p
                    v-if="
                        currentPrivateMessage.isLeave &&
                        !currentPrivateMessage.isHistory
                    "
                    class="text-sm text-gray-400"
                >
                    對方已離開聊天室，對方不會再收到新訊息
                </p>
                <p
                    v-else-if="currentPrivateMessage.isHistory"
                    class="text-sm text-gray-400 pb-1"
                >
                    此為歷史訊息，無法繼續傳送新訊息
                </p>
            </div>

            <!-- 私訊輸入 -->
            <div
                v-if="!currentPrivateMessage.isHistory"
                class="mt-2 flex gap-2 input-box"
            >
                <div class="input-area">
                    <input
                        v-model="newMessage"
                        maxlength="50"
                        type="text"
                        placeholder="輸入訊息..."
                        class="flex-1 px-2 py-1 rounded border"
                        :disabled="
                            !chatStore.isConnected &&
                            (currentPrivateMessage.isHistory ||
                                currentPrivateMessage.isLeave)
                        "
                        @keyup.enter="sendMessage"
                    />
                    <button
                        @click="sendMessage"
                        :disabled="!chatStore.isConnected || !newMessage.trim()"
                    >
                        送出
                    </button>
                </div>
            </div>
        </div>

        <!-- 若未選擇對象，顯示私訊列表(陌生訊息 & 歷史私訊) -->
        <template v-else>
            <div class="chat-container text-white rounded overflow-y-auto">
                <div v-if="unknownMessagesList.length">
                    <div class="font-bold py-1 text-white bg-green-400">
                        未讀訊息
                    </div>
                    <div
                        v-for="(unknownMsg, index) in unknownMessagesList"
                        :key="`unknownMsg__${index}`"
                        class="p-2 border-b border-b-gray-200/50 cursor-pointer hover:bg-gray-400 text-white hover:text-coffee"
                        @click="confirmNewMessage(unknownMsg)"
                    >
                        <div class="flex items-center">
                            <div class="flex-1">
                                <div class="flex justify-between items-center">
                                    <span class="font-medium">
                                        {{ unknownMsg.sender_name }}
                                    </span>
                                    <span class="text-sm text-gray-500">
                                        {{
                                            format(
                                                fromUnixTime(
                                                    unknownMsg.timstamp
                                                ),
                                                'yyyy-MM-dd HH:mm:ss'
                                            )
                                        }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="privateChannelList.length">
                    <div class="font-bold py-1 text-stone-800 bg-gray-400">
                        歷史訊息
                    </div>
                    <div
                        v-for="(channelObj, idx) in privateChannelList"
                        :key="idx"
                        class="border-b border-b-gray-200/50 cursor-pointer hover:bg-gray-400 p-2 rounded"
                        @click="openPrivateChat(channelObj)"
                    >
                        <div class="flex items-center">
                            <div class="flex-1">
                                <div class="flex justify-between items-center">
                                    <span class="font-medium">
                                        {{ channelObj.sender_name }}
                                    </span>
                                    <span class="text-sm text-gray-500">
                                        {{
                                            format(
                                                parseISO(channelObj.timstamp),
                                                'yyyy-MM-dd HH:mm:ss'
                                            )
                                        }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        v-if="privateChannelList.length > 10"
                        class="flex justify-center items-center gap-x-2"
                    >
                        <button
                            class="bg-gray-400 rounded-full w-6 h-6 text-coffee"
                            type="button"
                            @click="getPageData(-1)"
                            :disabled="page === 1"
                        >
                            <
                        </button>
                        <button
                            class="bg-gray-400 rounded-full w-6 h-6 text-coffee"
                            type="button"
                            @click="getPageData(1)"
                        >
                            >
                        </button>
                    </div>
                </div>
            </div>
        </template>
    </div>
</template>
