<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useNickname } from '@/vue-hooks/useNickname';
import { agoraToken } from '@/api/member/chat/agoraToken';
import { RotateCcw } from 'lucide-vue-next';
// import { memberMe } from '@/api/member/memberMe';

// 預設分頁為公頻
const activeTab = ref(0);

// Agora 配置
const appId = 'e7637d4f81124f24bbb7560cf0412220';
const userId = ref('39199');
const aToken = ref('');

// 顯示暱稱 & 頭像
const { nickname } = useNickname();
const { avatar } = useAvatar();
const otherAvatar = ref('');

// Agora RTM 客戶端
const signalingEngine = ref(null);
const messages = ref([]);
const newMessage = ref('');
const isLoggedIn = ref(false);
const isError = ref(false);
const showConnectionStatus = ref(true);

// 動態引入 Agora RTM SDK
const loadAgoraSDK = async () => {
    const AgoraRTM = await import('agora-rtm-sdk');
    return AgoraRTM.default;
};

// 獲取使用者資訊
// const getWhoAmI = async () => {
//     try {
//         const response = await memberMe();
//         if (response.status === 'ok') {
//             console.log('使用者資訊:', response.data);
//             nickname.value = response.data.nickname;
//             avatar.value = response.data.avatar;
//         }
//     } catch (error) {
//         console.error('Fetching API Error:', error);
//     }
// };

// 獲取 agoraToken，此為由自家後端產的 agora 合規 token
const getAgoraToken = async (token) => {
    try {
        const response = await agoraToken(token);

        if (response.status === 'ok') {
            console.log('Agora Token:', response.data.token);
            aToken.value = response.data.token;
            console.log('aToken:', aToken.value);
            console.log('typeof aToken:', typeof aToken.value);
            console.log('userId:', userId.value);
            console.log('typeof userId:', typeof userId.value);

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
        console.log('rtm init: ', rtm);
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
            await subscribeChannel(rtm);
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

const subscribeChannel = async (rtm) => {
    try {
        const msChannelName = 'publicChannel';
        await rtm.subscribe(msChannelName, {
            withMessage: true,
            withPresence: true
        });
        rtm.addEventListener('message', (event) => {
            console.log('訊息事件完整內容:', event);
            handleMessageReceived(event);
        });
        console.log('訂閱頻道成功');
    } catch (error) {
        console.log('訂閱頻道失敗：', error);
    }
};

const handleSomeoneAvatar = (url) => {
    otherAvatar.value = url;
};

const sendMessage = async () => {
    try {
        const msChannelName = 'publicChannel';
        const message = {
            messageType: 'TEXT',
            text: newMessage.value,
            timestamp: Date.now(),
            senderAvatar: avatar.value,
            senderId: userId.value,
            senderNickname: nickname.value
        };

        const result = await signalingEngine.value.publish(
            msChannelName,
            JSON.stringify(message)
        );
        newMessage.value = '';
        console.log('發送訊息 結果：', result);
    } catch (status) {
        console.log('發送訊息 錯誤：', status);
    }
};

const handleMessageReceived = (event) => {
    try {
        console.log('收到訊息:', event);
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
        console.log('目前訊息列表:', messages.value);
    } catch (error) {
        console.error('處理接收訊息錯誤:', error);
    }
};

const handleReload = () => {
    if (typeof window !== 'undefined') {
        window.location.reload();
    }
};

onMounted(async () => {
    const authStore = useAuthStore();
    const token = authStore.token;

    const userInfoStore = useUserInfoStore();

    // API 401 待修復
    // TODO: 等待 API 401 修復後，再啟用，目前先從 sessionStorage 取得 userId
    // await getWhoAmI();

    // 確保 userId 已正確載入
    if (userInfoStore.userId) {
        userId.value = userInfoStore.userId.toString();

        // 只有在成功獲取到 userId 後，才請求 Agora Token
        await getAgoraToken(token);
    } else {
        // 處理未成功獲取 userId 的情況
        console.error('無法獲取使用者 ID');
        isError.value = true;
    }
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="tabs">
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
        <div v-if="activeTab === 0" class="content">
            <div class="current-box">
                <!-- 除錯用：連接狀態 -->
                <div
                    v-if="showConnectionStatus"
                    class="connection-status flex justify-center"
                    :class="{ connected: isLoggedIn, error: isError }"
                >
                    {{
                        !isLoggedIn
                            ? isError
                                ? '連接失敗，請重整頁面'
                                : '連接中...'
                            : '已連接'
                    }}

                    <RotateCcw
                        v-if="isError"
                        @click.stop.prevent="handleReload"
                        class="cursor-pointer items-end relative left-2"
                    />
                </div>

                <!-- 消息列表 -->
                <div class="messages-container">
                    <div
                        v-for="message in messages"
                        :key="message.id"
                        class="message-wrapper"
                        :class="{ 'message-self': message.isSelf }"
                    >
                        <!-- 自己的訊息 -->
                        <div
                            v-if="message.isSelf"
                            class="msg-frame flex flex-col"
                        >
                            <div class="msg-frame flex flex-col">
                                <div class="flex flex-row items-start">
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

                                <div class="message-time">
                                    {{
                                        new Date(
                                            message.timestamp
                                        ).toLocaleTimeString()
                                    }}
                                </div>
                            </div>
                        </div>

                        <!-- 其他人的訊息 -->
                        <div v-else class="msg-frame flex flex-col">
                            <div class="flex flex-row">
                                <img
                                    :src="otherAvatar"
                                    alt=""
                                    class="avatar-other w-12 h-12 rounded-full"
                                />
                                <div class="message">
                                    <div class="message-content">
                                        {{ message.text }}
                                    </div>
                                </div>
                            </div>

                            <div class="message-time">
                                {{
                                    new Date(
                                        message.timestamp
                                    ).toLocaleTimeString()
                                }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 私訊內容 -->
        <div v-if="activeTab === 1" class="content">
            <div class="current-box">
                <!-- 複製公頻的結構，但有不同的 messages -->
            </div>
        </div>

        <!-- 好友內容 -->
        <div v-if="activeTab === 2" class="content">
            <div class="current-box">
                <!-- 好友列表結構 -->
            </div>
        </div>

        <!-- input boxes -->
        <div v-if="activeTab === 0" class="input-box">
            <!-- 輸入區域 -->
            <div class="input-area">
                <input
                    v-model="newMessage"
                    type="text"
                    placeholder="輸入訊息..."
                    :disabled="!isLoggedIn"
                />
                <button
                    @click="sendMessage"
                    :disabled="!isLoggedIn || !newMessage.trim()"
                >
                    送出
                </button>
            </div>
        </div>

        <div v-if="activeTab === 1" class="input-box">
            <!-- 私訊輸入區域 -->
        </div>

        <div v-if="activeTab === 2" class="input-box">
            <!-- 好友操作區域 -->
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
        position: absolute;
        top: 0;
        left: 10%;
        width: 80%;
    }

    .tabs button {
        flex: 1;
        padding: 8px;
        border: none;
        border-radius: 40px;
        background: #ca6c90;
        color: white;
        cursor: pointer;
    }

    .tabs button.active {
        background: #522b33;
        color: white;
    }

    .content {
        width: 80%;
        height: 100%;
        left: 10%;
        top: 40px;
        position: relative;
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

    .avatar-me {
        margin-left: 8px;
    }

    .avatar-other {
        margin-right: 8px;
    }
}

.message {
    position: relative;
    width: calc(100% - 40px);
    padding: 8px 12px;
    border-radius: 12px;
    background: #e5ebff;
    color: #000;

    .message-content {
        word-break: break-all;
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

.message-time {
    font-size: 10px;
    color: #999;
    text-align: right;
    margin-top: 4px;
    margin-right: 60px;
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
</style>
