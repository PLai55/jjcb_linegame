<script setup>
import {
    ref,
    onMounted,
    nextTick,
    defineAsyncComponent,
    computed,
    useTemplateRef,
    watch
} from 'vue';
import { useAuthStore } from '@/stores/useAuthStore';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useNickname } from '@/vue-hooks/useNickname';
import { agoraToken } from '@/api/member/chat/agoraToken';
import { RotateCcw } from 'lucide-vue-next';
import { memberMe } from '@/api/member/memberMe';
import { CircleChevronLeft } from 'lucide-vue-next';
import { addFriend } from '@/api/member/chat/addFriend';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import Divider from '@/views/play-now/lobby/nav-views/chat/Divider.vue';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { add, del, list } from '@/api/v1/friend';
import { format, fromUnixTime } from 'date-fns';
import constant from '@/utils/constant';

const channelMap = {
    0: 'publicChannel',
    1: 'privateChannel'
};

const cStore = useChatServiceStore();
const uStore = useUserInfoStore();

const { messages } = storeToRefs(cStore);
const emit = defineEmits(['openPopupMidair']);

const publicMessages = computed(() => {
    const myName = uStore.officialProfile.nickName;
    const c = channelMap[activeTab.value];
    const m = messages.value[c].map((msg) => {
        return {
            ...msg,
            isSelf: myName === msg.sender_name
        };
    });

    return m;
});

const privateChannelList = computed(() => {
    const m = Object.values(messages.value.privateChannel).map((msg) => {
        return {
            channelId: msg.channel_id,
            ...JSON.parse(msg.last_msg)
        };
    });

    return m;
});

const privateMessages = computed(() => {
    const myName = uStore.officialProfile.nickName;
    const m = cStore.currentPrivateMessages.map((msg) => {
        return {
            ...JSON.parse(msg.content),
            isSelf: myName === msg.sender_name
        };
    });

    console.log(m);
    return m;
});

// 預設分頁為公頻
const activeTab = ref(0);

const privateMessageContainer = useTemplateRef('privateMessageContainer');

// Agora 配置
const appId = 'e7637d4f81124f24bbb7560cf0412220';
const userId = ref(''); // 自己的 UserId
const aToken = ref('');

// 顯示自己的暱稱 & 頭像
const { nickname } = useNickname();
const { avatar, defaultAvatar } = useAvatar();

// 別人的頭像
const otherAvatar = ref('');

// Agora RTM 客戶端
const signalingEngine = ref(null);
// const messages = ref([]);
const newMessage = ref('');
const isLoggedIn = ref(false);
const isError = ref(false);
const showConnectionStatus = ref(true);

// 聊天訊息自動滾至最新(底部)
const messagesContainerRef = ref(null);

// 公頻相關
const activeMessageId = ref(null); // 追踪當前被點擊的訊息頭像 ID

// 好友相關
const friendsListRef = ref([]); // 好友列表
const showFriendPopup = ref(false); // 控制好友選項彈窗的顯示
const selectedUser = ref(null); // 當前選中的用戶（用於加好友）
const currentPrivateChat = ref(null); // 當前私聊對象
// const privateMessages = ref({});
const privateMessage = ref('');

// 動態引入 Agora RTM SDK
const loadAgoraSDK = async () => {
    const AgoraRTM = await import('agora-rtm-sdk');
    return AgoraRTM.default;
};

const checkIsOnline = (friendId) => {
    return friendsListRef.value.some((friend) => friend.userId === friendId);
};

// 獲取使用者資訊
const getWhoAmI = async (token) => {
    try {
        const response = await memberMe(token);
        if (response.status === 'ok') {
            // console.log('使用者資訊:', response.data);
            userId.value = response.data.id.toString();
            nickname.value = response.data.name;

            console.log('API 返回的好友列表:', response.data.friends);

            // 獲取好友清單
            friendsListRef.value = response.data.friends.map((friend) => ({
                userId: String(friend.friend_id),
                name: friend.name,
                avatar: friend.avatar,
                activityValue: friend.activityValue,
                viplevel: friend.viplevel
            }));
            console.log('處理後的好友列表:', friendsListRef.value);
            return 'ok';
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

// 獲取 agoraToken，此為由自家後端產的 agora 合規 token
const getAgoraToken = async (token) => {
    try {
        const response = await agoraToken(token);

        if (response.status === 'ok') {
            // console.log('Agora Token:', response.data.token);
            aToken.value = response.data.token;

            if (userId.value && aToken.value) {
                await initRTM();
            }
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

// 初始化 Agora RTM
const initRTM = async () => {
    try {
        // 使用動態導入獲取 AgoraRTM
        const AgoraRTM = await loadAgoraSDK();

        const rtm = new AgoraRTM.RTM(appId, userId.value);
        // console.log('rtm init: ', rtm);
        loginAgoraServer(rtm);
    } catch (status) {
        console.log('Agora RTM init 錯誤狀態：', status);
        isError.value = true;
    }
};

const loginAgoraServer = async (rtm) => {
    try {
        const result = await rtm.login({ token: aToken.value });
        console.log('登入結果：', result);
        if (result) {
            console.log('登入成功');

            isLoggedIn.value = true;
            signalingEngine.value = rtm;
            showConnectionStatus.value = true;

            // 1200毫秒後隱藏連接狀態
            setTimeout(() => {
                showConnectionStatus.value = false;
            }, 1800);

            // 務必先訂閱頻道
            await subscribeChannels(rtm);
        }

        if (isLoggedIn.value) {
            console.log('已經登入，不需要重複登入');
            return;
        }
    } catch (status) {
        console.log('login Agora Server 錯誤狀態：', status);
        isLoggedIn.value = false;
    }
};

const subscribeChannels = async (rtm) => {
    try {
        // 訂閱公頻
        const msChannelName = 'publicChannel';
        await rtm.subscribe(msChannelName, {
            withMessage: true,
            withPresence: true
        });

        // 訂閱自己的個人頻道
        await rtm.subscribe(userId.value, {
            withMessage: true,
            withPresence: true
        });

        // 監聽所有消息
        rtm.addEventListener('message', (event) => {
            console.log('訊息事件完整內容:', event);
            if (event.channelName === 'publicChannel') {
                // 處理公頻消息
                handlePublicChannelMessage(event);
            } else {
                // 處理 User Channel 消息
                console.log('這是個人頻道的監聽！！！！！！');
                handleUserChannelMessage(event);
            }
        });

        console.log('訂閱頻道成功');
    } catch (error) {
        console.log('訂閱頻道失敗：', error);
    }
};

const handleSomeoneAvatar = (url) => {
    if (activeTab.value === 0) {
        otherAvatar.value = url;
    } else if (activeTab.value === 1 && currentPrivateChat.value) {
        currentPrivateChat.value.avatar = url;
    }
};

const sendPublicMessage = async () => {
    try {
        const msgData = {
            id: 'cwct_sayto',
            payload: JSON.stringify({
                channel_id: 'publicChannel', // 公頻
                t: 'message',
                m: newMessage.value
            })
        };

        cStore.sendMessage(msgData, 'publicChannel');
        newMessage.value = '';

        // 發送消息後滾動到底部
        nextTick(() => {
            scrollToBottom();
        });
    } catch (status) {
        console.log('發送訊息 錯誤：', status);
    }
};

// 處理公頻消息
const handlePublicChannelMessage = (event) => {
    try {
        console.log('收到公頻消息:', event);
        const receivedMessage = JSON.parse(event.message);

        // 如果是其他人的訊息，更新其他人的頭像
        if (event.publisher !== userId.value) {
            handleSomeoneAvatar(receivedMessage.senderAvatar || '');
        }

        messages.value.push({
            id: Date.now(),
            senderId: event.publisher,
            text: receivedMessage.text,
            timestamp: receivedMessage.timestamp,
            isSelf: event.publisher === userId.value,
            senderAvatar: receivedMessage.senderAvatar || '',
            senderNickname: receivedMessage.senderNickname || ''
        });

        // 有人傳新訊息，就滾動到底部
        nextTick(() => {
            scrollToBottom();
        });
    } catch (error) {
        console.error('處理公頻消息錯誤:', error);
    }
};

// 處理 UserChannel 消息
const handleUserChannelMessage = async (event) => {
    console.log('FN handleUserChannelMessage, 所有私聊訊息的事件 :', event);
    try {
        const receivedMessage = JSON.parse(event.message);
        console.log('收到私聊消息:', receivedMessage);

        // 獲取發送者ID/頭貼/暱稱等資訊
        const senderId = receivedMessage.senderId;
        console.log('私聊消息來自:', senderId);

        // 处理加好友消息
        if (receivedMessage.text === '__ADD_FRIEND__') {
            const newFriend = {
                userId: senderId
            };

            if (
                !friendsListRef.value.some(
                    (friend) => friend.userId === senderId
                )
            ) {
                if (friendsListRef.value[0].userId === '') {
                    friendsListRef.value[0] = newFriend;
                } else {
                    friendsListRef.value.push(newFriend);
                }
            }
            return;
        }

        // 初始化消息存储结构
        if (!privateMessages.value[senderId]) {
            privateMessages.value[senderId] = {
                messages: [] // 添加 messages 数组
            };
        }

        // 添加新消息
        const newMessage = {
            id: Date.now(),
            senderId: senderId,
            text: receivedMessage.text,
            timestamp: receivedMessage.timestamp,
            isSelf: false,
            senderAvatar: receivedMessage.senderAvatar || '',
            senderNickname: receivedMessage.senderNickname || ''
        };

        // 更新消息列表
        privateMessages.value[senderId].messages.push(newMessage);
    } catch (error) {
        console.error('處理 UserChannel 私聊消息錯誤:', error);
    }
};

// 點擊頭像時顯示選項
const showUserOptions = (message, index) => {
    // 檢查是否已經是好友
    console.log('顯示私訊/加好友選項: message = ', message);
    console.log('當前用戶 ID:', userId.value);
    console.log('目前的好友列表 friendsListRef:', friendsListRef.value);

    console.log(
        '確認是否已經加好友，顯示不同 UI, current friendsListRef:',
        friendsListRef.value
    );

    if (friendsListRef.value) {
        const isFriend = friendsListRef.value.some(
            (friend) => friend.userId === message.senderId
        );

        console.log('是否已經是好友:', isFriend);
        console.log('目前的好友列表:', friendsListRef.value);
        console.log('檢查 ID 類型:', {
            friendIds: friendsListRef.value?.map((f) => typeof f.userId),
            messageSenderId: typeof message.senderId
        });

        if (isFriend) {
            // 如果已經是好友，直接跳轉到私聊
            // startPrivateChat({
            //     userId: message.senderId,
            //     nickname: message.senderNickname,
            //     avatar: message.senderAvatar
            // });
            // return;
        }
    }

    activeMessageId.value = index;
    selectedUser.value = message;
    showFriendPopup.value = true;

    console.log('selectedUser:', selectedUser.value);

    console.log('下拉選單條件檢查：', {
        showFriendPopup: showFriendPopup.value,
        selectedUserSenderId: selectedUser.value?.senderId,
        messageSenderId: message.senderId,
        activeMessageId: activeMessageId.value,
        messageId: message.id
    });
};

const closeUserOptions = () => {
    showFriendPopup.value = false;
    activeMessageId.value = null;
    selectedUser.value = null;
};

// 發送好友邀請
const handleFriendRequest = async (target) => {
    console.log('發送加好友邀請, target:', target);
    try {
        const { sender_name, sender_id } = target;
        const result = await add({
            target_nickname: sender_name,
            target_user_id: sender_id
        });

        const { code } = result.data;
        if (code !== constant.ResponseCode.Success) {
            alert('加入好友失敗');
            return;
        }
        alert('加入好友成功');
    } catch (error) {
        console.error('發送 UserChannel 加好友，失敗:', error);
    }
};

const getFriendList = async () => {
    try {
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
            friendsListRef.value = list;

            console.log(friendsListRef.value);
        }
    } catch (err) {
        console.error(err);
    }
};

const removeFriend = async (friend) => {
    try {
        const confirmRemove = confirm(
            `確定要從好友名單移除${friend.friend_nickname}嗎?`
        );

        if (confirmRemove) {
            const result = await del({
                target_nickname: friend.friend_nickname,
                target_user_id: friend.friend_user_id
            });

            const { code } = result.data;
            if (code !== constant.ResponseCode.Success) {
                alert('刪除失敗');
                return;
            }
            await getFriendList();
        }
    } catch (err) {
        console.error(err);
    }
};

// 開始私聊
const startPrivateChat = async (friend) => {
    try {
        console.log('開始與好友 ', friend, ' 私聊');
        activeTab.value = 1; // 切換到私聊標籤
        const msgData = {
            id: 'cwct_inviteto',
            payload: JSON.stringify({
                receiver_id: friend.sender_id
            })
        };

        cStore.sendMessage(msgData);
        currentPrivateChat.value = friend;

        // console.log(friend);
    } catch (status) {
        console.log('發送訊息 錯誤：', status);
    }
};

// 新增發送私聊功能
const sendPrivateMessage = async () => {
    if (!currentPrivateChat.value || !privateMessage.value.trim()) return;

    try {
        const channedlId = cStore.currentPrivateId;
        const senderId = uStore.officialProfile.userId;
        const sendName = uStore.officialProfile.nickName;
        const recevierId = currentPrivateChat.value.sender_id;
        const recevierName = currentPrivateChat.value.sender_name;
        const msgData = {
            id: 'cwct_sayto',
            payload: JSON.stringify({
                channel_id: channedlId,
                receiver_id: recevierId,
                receiver_name: recevierName,
                sender_id: senderId,
                sender_name: sendName,
                t: 'message',
                m: privateMessage.value
            })
        };
        cStore.sendMessage(msgData);
        // 發送消息後滾動到底部
        nextTick(() => {
            scrollToBottom();
        });
    } catch (status) {
        console.log('發送訊息 錯誤：', status);
    }
};

// 打開私聊
const openPrivateChat = (chat) => {
    currentPrivateChat.value = chat;
    const { channelId } = chat;
    const msgData = {
        id: 'CWCT_PRIVATECHATCONTENT',
        payload: JSON.stringify({
            channel_id: channelId,
            page: 1,
            page_size: 10
        })
    };

    cStore.sendMessage(msgData);
};

// 關閉私聊，返回列表
const closePrivateChat = () => {
    currentPrivateChat.value = null;
    privateMessage.value = ''; // 清空輸入框
    getPrivateChatList();
};

const handleReload = () => {
    if (typeof window !== 'undefined') {
        window.location.reload();
    }
};

const scrollToBottom = () => {
    setTimeout(() => {
        nextTick(() => {
            let container = null;
            if (activeTab.value === 0) {
                container = messagesContainerRef.value;
            }

            if (activeTab.value === 1) {
                container = privateMessageContainer.value;
            }

            if (container) {
                container.scrollTop =
                    container.scrollHeight - container.clientHeight;
            }
        });
    }, 100);
};

const getAvatarUrl = (avatarName) => {
    if (!avatarName) {
        return 'http://localhost:3000/src/assets/images/play-now/avatar_01.png';
    }
    return `http://localhost:3000/src/assets/images/play-now/${avatarName}.png`;
};

const handleImageError = (event) => {
    event.target.src =
        'http://localhost:3000/src/assets/images/play-now/avatar_01.png';
};

const openAddFriend = () => {
    console.log('openAddFriend');
    emit(
        'openPopupMidair',
        '新增好友',
        defineAsyncComponent(
            () => import('@/views/play-now/lobby/nav-views/chat/AddFriend.vue')
        ),
        {
            onFriendAdded: () => refreshFriendsList()
        }
    );
};

const refreshFriendsList = async () => {
    try {
        const authStore = useAuthStore();
        const token = authStore.token;

        const response = await memberMe(token);
        if (response.status === 'ok') {
            // 更新好友列表
            friendsListRef.value = response.data.friends.map((friend) => ({
                userId: String(friend.friend_id),
                name: friend.name,
                avatar: friend.avatar,
                activityValue: friend.activityValue,
                viplevel: friend.viplevel
            }));
            console.log('好友列表已更新:', friendsListRef.value);
        }
    } catch (error) {
        console.error('刷新好友列表失敗:', error);
    }
};

const getPrivateChatList = () => {
    const msgData = {
        id: 'CWCT_PRIVATECHATLIST',
        payload: JSON.stringify({})
    };

    cStore.sendMessage(msgData);
};

const confirmNewMessage = () => {
    try {
        const { channel_id, receiver_id } = messages.value.unknownMessages;
        const msgData = {
            id: 'cwct_confirmto',
            payload: JSON.stringify({
                channel_id: channel_id,
                receiver_id: receiver_id
            })
        };

        cStore.sendMessage(msgData);
        // currentPrivateChat.value = getPriveateMesasgeContent();
    } catch (err) {
        console.error(err);
    }
};

watch(
    () => activeTab.value,
    () => {
        if (activeTab.value === 1 && !currentPrivateChat.value) {
            getPrivateChatList();
            return;
        }
        if (activeTab.value === 2) {
            getFriendList();
            return;
        }
    }
);

watch(
    () => messages.value.unknownMessages,
    (oldValue, newValue) => {
        if (newValue) {
            confirmNewMessage();
        }
    },
    { deep: true }
);

onMounted(() => {
    cStore.start();
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="tabs mt-8">
            <button
                v-for="(tab, index) in ['公頻', '私訊', '好友']"
                :key="index"
                :class="{ active: activeTab === index }"
                @click="activeTab = index"
            >
                {{ tab }}
            </button>
        </div>

        <!-- 公頻內容 -->
        <div v-if="activeTab === 0" class="content mt-8">
            <div class="current-box">
                <!-- 除錯用：連接狀態 -->
                <div
                    v-if="showConnectionStatus"
                    class="connection-status flex justify-center"
                    :class="{ connected: isLoggedIn, error: isError }"
                >
                    {{ cStore.isConnected ? '已連接' : '連接中' }}

                    <RotateCcw
                        v-if="isError"
                        @click.stop.prevent="handleReload"
                        class="cursor-pointer items-end relative left-2"
                    />
                </div>

                <!-- 消息列表 -->
                <div
                    ref="messagesContainerRef"
                    class="messages-container"
                    @click="closeUserOptions"
                >
                    <div
                        v-for="(message, index) in publicMessages"
                        :key="`msgIndex__${index}`"
                        class="message-wrapper flex-col"
                        :class="{
                            'message-self': message.isSelf
                        }"
                    >
                        <div
                            class="msg-frame flex flex-col"
                            :class="{ 'ml-auto': message.isSelf }"
                        >
                            <div
                                class="flex flex-row"
                                :class="{
                                    ' flex-row-reverse': !message.isSelf
                                }"
                            >
                                <div class="message">
                                    <div class="message-content">
                                        {{ message.m }}
                                    </div>
                                </div>
                                <div class="relative">
                                    <img
                                        :src="
                                            message.isSelf
                                                ? avatar
                                                : defaultAvatar
                                        "
                                        alt=""
                                        class="w-12 h-12 rounded-full"
                                        :class="[
                                            message.isSelf
                                                ? 'ml-2'
                                                : 'mr-2 cursor-pointer'
                                        ]"
                                        @click.stop="
                                            showUserOptions(message, index)
                                        "
                                    />
                                    <div
                                        v-show="
                                            !message.isSelf &&
                                            showFriendPopup &&
                                            selectedUser?.sender_id ===
                                                message.sender_id &&
                                            activeMessageId === index
                                        "
                                        class="friend-popup absolute left-0 top-14 bg-[#5c4264] p-2 rounded shadow-lg z-50"
                                    >
                                        <button
                                            class="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                                            @click="startPrivateChat(message)"
                                        >
                                            私訊
                                        </button>
                                        <button
                                            v-if="
                                                !friendsListRef.some(
                                                    (friend) =>
                                                        String(
                                                            friend.userId
                                                        ) ===
                                                        String(message.senderId)
                                                )
                                            "
                                            class="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                                            @click="
                                                handleFriendRequest(message)
                                            "
                                        >
                                            加好友
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="message-time-me">
                                {{
                                    new Date(message.timstamp).toLocaleString()
                                }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 私訊內容 -->
        <div v-if="activeTab === 1" class="content mt-8">
            <div class="current-box">
                <!-- 私訊列表 -->
                <div v-if="!currentPrivateChat" class="w-full h-full">
                    <div
                        class="messages-container"
                        ref="privateMessageContainer"
                    >
                        <div
                            v-for="(pMsg, index) in privateChannelList"
                            :key="`pMessage__${index}`"
                            class="private-chat-item p-2 border-b cursor-pointer hover:bg-gray-50"
                            @click="openPrivateChat(pMsg)"
                        >
                            <div class="flex items-center">
                                <img
                                    :src="defaultAvatar"
                                    alt="avatar"
                                    class="w-12 h-12 rounded-full mr-3"
                                />
                                <div class="flex-1">
                                    <div
                                        class="flex justify-between items-center"
                                    >
                                        <span class="font-medium">
                                            {{ pMsg.sender_name }}
                                        </span>
                                        <span class="text-sm text-gray-500">
                                            {{ new Date().toLocaleString() }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 單一對象對話 -->
                <div v-else class="w-full h-full">
                    <div
                        v-if="currentPrivateChat"
                        ref="messagesContainerRef"
                        class="messages-container-private"
                    >
                        <!-- 私訊頭部 -->
                        <div
                            class="private-chat-header sticky top-0 z-10 w-[120%] mt-[-20px] ml-[-10%] px-4 py-3 flex items-center bg-[#ca6c90] mb-6"
                        >
                            <button
                                class="mr-2 text-white hover:text-gray-800 flex flex-row items-left"
                                @click="closePrivateChat"
                            >
                                <CircleChevronLeft class="ml-1" />
                                <span class="ml-1">返回</span>
                            </button>
                            <img
                                :src="defaultAvatar"
                                alt="avatar"
                                class="w-8 h-8 rounded-full mr-2 ml-4"
                            />
                            <span class="font-medium">
                                {{ currentPrivateChat.sender_name }}
                            </span>
                        </div>

                        <div
                            v-for="(message, index) in privateMessages"
                            :key="`currentPrivateMsg__${index}`"
                            class="message-wrapper"
                            :class="{
                                'message-self': message.isSelf
                            }"
                        >
                            <div
                                class="msg-frame flex flex-col"
                                :class="{ 'ml-auto': message.isSelf }"
                            >
                                <div
                                    class="flex flex-row"
                                    :class="{
                                        ' flex-row-reverse': !message.isSelf
                                    }"
                                >
                                    <div class="message">
                                        <div class="message-content">
                                            {{ message.m }}
                                        </div>
                                    </div>
                                    <img
                                        :src="defaultAvatar"
                                        alt=""
                                        class="avatar-me w-12 h-12 rounded-full"
                                        :class="[
                                            message.isSelf
                                                ? 'ml-2'
                                                : 'mr-2 cursor-pointer'
                                        ]"
                                    />
                                </div>
                                <div class="message-time-me">
                                    {{
                                        new Date(
                                            message.timstamp
                                        ).toLocaleString()
                                    }}
                                </div>
                            </div>
                        </div>
                        <!-- 消息列表 -->
                        <!-- <div
                            v-for="message in privateMessages[
                                currentPrivateChat.userId
                            ]?.messages"
                            :key="message.id"
                            class="message-wrapper"
                            :class="{ 'message-self': message.isSelf }"
                        >
                            <div
                                v-if="message.isSelf"
                                class="msg-frame flex flex-col"
                            >
                                <div class="flex flex-row">
                                    <div class="message">
                                        <div class="message-content">
                                            {{ message.text }}
                                        </div>
                                    </div>
                                    <img
                                        :src="avatar"
                                        alt=""
                                        class="avatar-me w-12 h-12 rounded-full"
                                    />
                                </div>
                                <div class="message-time-me">
                                    {{ formatTime(message.timestamp) }}
                                </div>
                            </div>

                            <div v-else class="msg-frame flex flex-col">
                                <div class="flex flex-row">
                                    <img
                                        :src="
                                            currentPrivateChat.avatar ||
                                            defaultAvatar
                                        "
                                        alt=""
                                        class="avatar-other w-12 h-12 rounded-full"
                                    />
                                    <div class="message">
                                        <div class="message-content">
                                            {{ message.text }}
                                        </div>
                                    </div>
                                </div>
                                <div class="message-time-other">
                                    {{ formatTime(message.timestamp) }}
                                </div>
                            </div>
                        </div> -->
                    </div>
                </div>
            </div>
        </div>

        <!-- 好友列表 -->
        <div v-if="activeTab === 2" class="content mt-8">
            <div class="current-box">
                <div class="flex justify-end mb-4 right-0">
                    <GenericBtn
                        size="small"
                        @click="openAddFriend"
                        color="green"
                        text="加好友"
                    />
                </div>
                <div
                    v-if="friendsListRef && friendsListRef.length > 0"
                    class="friends-list overflow-y-auto"
                >
                    <div
                        v-for="f in friendsListRef"
                        :key="f.friend_user_seq_id"
                        class="friend-item flex flex-col items-center pt-2 cursor-pointer hover:bg-gray-10"
                        :data-userid="f.friend_user_id"
                        @click="startPrivateChat(f)"
                    >
                        <div
                            class="flex flex-row w-full justify-around px-2 items-center gap-4"
                        >
                            <img
                                :src="defaultAvatar"
                                :alt="f.avatar"
                                class="w-16 h-16 rounded-full mr-2 object-cover border-[#d7a762] border-solid border-2"
                                @error="handleImageError"
                            />
                            <div class="flex-1">
                                <div class="flex flex-row items-start gap-2">
                                    <span
                                        class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px]"
                                    >
                                        VIP {{ f.friend_vip || 0 }}
                                    </span>
                                    <!-- <span class="text-[12px] text-white">
                                        貢獻度 {{ f.activityValue || 0 }}
                                    </span> -->
                                </div>
                                <p
                                    class="flex flex-row item-start text-[18] text-white truncate mt-2"
                                >
                                    {{ f.friend_nickname || '暫無暱稱' }}
                                </p>
                                <!-- <span
                                    v-if="f.friend_id"
                                    class="text-sm text-[#522b33]"
                                >
                                    {{ f.friend_user_id }}
                                </span> -->
                            </div>
                            <button
                                type="button"
                                class="rounded-lg bg-red-400 px-2 py-1"
                                @click.stop="removeFriend(f)"
                            >
                                刪除
                            </button>
                            <!-- <span
                                class="text-sm text-[#a3a3a3]"
                                :class="
                                    'text-[' +
                                    (checkIsOnline(friend.userId)
                                        ? '#28a745'
                                        : '#dc3545') +
                                    ']'
                                "
                            >
                                {{ checkIsOnline() ? '在線' : '離線' }}
                            </span> -->
                        </div>
                        <Divider />
                    </div>
                </div>

                <!-- 無好友時顯示提示 -->
                <div
                    v-else
                    class="flex flex-col items-center justify-center h-64"
                >
                    <p class="text-[#a97855]">目前沒有好友</p>
                </div>
            </div>
        </div>

        <!-- 公頻輸入區域 -->
        <div v-if="activeTab === 0" class="input-box">
            <!-- 輸入區域 -->
            <div class="input-area">
                <input
                    v-model="newMessage"
                    type="text"
                    placeholder="輸入訊息..."
                    :disabled="!cStore.isConnected"
                />
                <button
                    @click="sendPublicMessage"
                    :disabled="!cStore.isConnected || !newMessage.trim()"
                >
                    送出
                </button>
            </div>
        </div>

        <!-- 私訊輸入區域 -->
        <div v-if="activeTab === 1" class="input-box">
            <div v-if="currentPrivateChat" class="input-area">
                <input
                    v-model="privateMessage"
                    type="text"
                    placeholder="輸入私訊..."
                    :disabled="!currentPrivateChat"
                />
                <button
                    @click="sendPrivateMessage"
                    :disabled="!currentPrivateChat || !privateMessage.trim()"
                >
                    送出
                </button>
            </div>
        </div>

        <!-- 好友清單底部(無操作) -->
        <div v-if="activeTab === 2" class="input-box"></div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .tabs {
        width: 100%;
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
        position: absolute;
        top: 0;
        left: 10%;
        width: 80%;
        font-size: 14px;
    }

    .tabs button {
        flex: 1;
        padding: 8px;
        border: none;
        border-radius: 40px;
        color: white;
        cursor: pointer;

        -webkit-backdrop-filter: blur(1px);
        backdrop-filter: blur(1px);
        box-shadow:
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.147),
            inset -2px -2px 1px 0 #68343f;
        background-color: #a55365;
    }

    .tabs button.active {
        color: white;

        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
        background-color: #4b2b31;
    }

    .content {
        width: 80%;
        height: calc(100vh - 260px);
        left: 10%;
        top: 40px;
        position: relative;
        overflow: hidden;
    }
}

.input-box {
    height: 140px;
    padding: 0px 16px 0 16px;
    background-image: linear-gradient(135deg, #ca6c90, #ca6c90);
    box-shadow:
        inset -3px -3px 7px rgba(0, 0, 0, 0.4),
        inset 3px 3px 7px rgba(255, 255, 255, 0.4);
    border-radius: 24px 24px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-direction: row;
    position: fixed;
    bottom: 0;
    left: -8px;
    right: -8px;
    z-index: 10;
}

.current-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: transparent;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.connection-status {
    padding: 8px;
    text-align: center;
    background-color: #f5f5f5;
    color: #666;
    border-radius: 10px;
    margin-bottom: 4px;
}

.connection-status.connected {
    background-color: #e6f7e6;
    color: #28a745;
}

.connection-status.error {
    background-color: #fff3f3;
    color: #dc3545;
}

.messages-container {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background-color: #522b33;
    border-radius: 10px;
    border: solid 1px #94639d;
    height: 100%;
    scroll-behavior: smooth;
    max-height: calc(100vh - 400px);

    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
    &::-webkit-scrollbar {
        display: none; /* Chrome, Safari and Opera */
    }
}

.messages-container-private {
    flex: 1;
    overflow-y: auto;
    padding: 0 16px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background-color: #522b33;
    border-radius: 10px;
    border: solid 1px #94639d;
    height: 100%;
    scroll-behavior: smooth;
    max-height: calc(100vh - 300px);

    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
    &::-webkit-scrollbar {
        display: none; /* Chrome, Safari and Opera */
    }
}

.message-wrapper {
    display: flex;
    margin-bottom: 8px;
}

.message-self {
    justify-content: flex-end;
}

.msg-frame {
    width: fit-content;

    .avatar-other {
        margin-right: 16px;
    }
}

.message {
    position: relative;
    width: calc(100% - 40px);
    padding: 12px;
    word-break: break-all;
    padding-right: 8px !important;
    border-radius: 12px;
    background: #e5ebff;
    color: #000;

    .message-content {
        text-align: left;
    }
}

.message-self .message {
    background: #fcf8dd;
    color: #000;
}

.message-wrapper:not(.message-self) .message {
    background-color: #e5ebff;
    color: #000;
}

.message-sender {
    font-size: 12px;
    color: #666;
    margin-bottom: 4px;
}

.message-time-me {
    font-size: 10px;
    color: #999;
    text-align: right;
    margin-top: 4px;
    margin-right: 58px;
}

.message-time-other {
    font-size: 10px;
    color: #999;
    text-align: right;
    margin-top: 4px;
    margin-right: 0;
}

.friend-popup {
    background: white;
    border: 1px solid #ddd;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    min-width: 120px;
}

.friend-popup button {
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    padding: 8px 12px;
    cursor: pointer;
    transition: background-color 0.2s;
}

.friend-popup button:hover {
    background-color: #f5f5f5;
}

.input-area {
    padding: 16px 20px 52px 20px;
    display: flex;
    gap: 8px;
}

.input-area input {
    flex: 1;
    width: 240px;
    padding: 8px 12px;
    border: 1px solid #ca6c90;
    color: #ca6c90;
    border-radius: 20px;
    outline: none;
    background-color: #522b33;

    &::placeholder {
        color: #ca6c90;
    }
}

.input-area input:focus {
    border-color: #ddd;
}

.input-area button {
    padding: 8px 16px;
    background-image: linear-gradient(135deg, #02ae82, #00d49d);
    color: white;
    border: none;
    border-radius: 20px;
    cursor: pointer;
}

.input-area button:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.friends-list {
    height: calc(100% - 140px);
    padding: 16px;
    background-color: #522b33;
    border-radius: 10px;
    border: solid 1px #94639d;
    overflow-y: auto;

    /* 隱藏滾動條 */
    &::-webkit-scrollbar {
        display: none;
    }
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none; /* Firefox */
}

.friend-item {
    background: #522b33;
    margin-bottom: 8px;
    border-radius: 8px;
    transition: all 0.3s;
}

.friend-item:hover {
    background: rgba(255, 255, 255, 0.2);
}

.friend-name {
    color: #fff;
}

.user-level {
    background-image: linear-gradient(to bottom, #fbc323, #fde397);
    text-shadow: 1px 1px 0 #fff8e4;
}
</style>
