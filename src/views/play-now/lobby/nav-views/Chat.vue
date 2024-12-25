<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
// import AgoraRTM from 'agora-rtm-sdk';
import { useAuthStore } from '@/stores/useAuthStore';
import { agoraToken } from '@/api/member/chat/agoraToken';

const loadAgoraSDK = async () => {
    const AgoraRTM = await import('agora-rtm-sdk');
    return AgoraRTM.default;
};

// Agora 配置 // 暫時先用同一個 userId 產 agoraToken
const appId = 'e7637d4f81124f24bbb7560cf0412220';
const userId = '39199';
const aToken = ref('');

// Agora RTM 客戶端
const signalingEngine = ref(null);
const messages = ref([]);
const newMessage = ref('');
const isConnected = ref(false);
const error = ref(null);

// 由自家後端產 agora 的合規 token
// 此為測試用，暫時都先用 userid 39199
const getAgoraToken = async (token) => {
    try {
        const response = await agoraToken(token);

        if (response.status === 'ok') {
            console.log('Agora Token:', response.data.token);
            aToken.value = response.data.token;
            console.log('aToken:', aToken.value);
            console.log('typeof aToken:', typeof aToken.value);

            await initRTM();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

// 初始化 Agora RTM
const isLoggedIn = ref(false);
// const { RTM } = AgoraRTM;
const initRTM = async () => {
    try {
        // 使用動態導入獲取 AgoraRTM
        const AgoraRTM = await loadAgoraSDK();

        const rtm = new AgoraRTM.RTM(appId, userId);
        console.log('rtm init: ', rtm);
        loginAgoraServer(rtm);
    } catch (status) {
        console.log('Agora RTM init 錯誤狀態：', status);
    }
};

const loginAgoraServer = async (rtm) => {
    try {
        const result = await rtm.login({ token: aToken.value });
        console.log('登入結果：', result);
        isLoggedIn.value = true;
        signalingEngine.value = rtm;

        // 先訂閱頻道
        await subscribeChannel(rtm);
        // 再發送訊息
        await sendMessage(rtm);
    } catch (status) {
        console.log('login Agora Server 錯誤狀態：', status);
        isLoggedIn.value = false;
    }
};

const subscribeChannel = async (rtm) => {
    try {
        const msChannelName = 'testChannel';
        await rtm.subscribe(msChannelName, {
            withMessage: true,
            withPresence: true
        });
        console.log('訂閱頻道成功');
    } catch (error) {
        console.log('訂閱頻道失敗：', error);
    }
};

const sendMessage = async (rtm) => {
    try {
        const msChannelName = 'testChannel';
        const message = {
            messageType: 'TEXT',
            text: '測試訊息',
            timestamp: Date.now()
        };
        const result = await rtm.publish(
            msChannelName,
            JSON.stringify(message)
        );
        console.log('發送訊息 結果：', result);
    } catch (status) {
        console.log('發送訊息 錯誤：', status);
    }
};

onMounted(async () => {
    const authStore = useAuthStore();
    const token = authStore.token;

    await getAgoraToken(token);
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content">
            <div class="current-box">
                <!-- 錯誤提示 -->
                <div v-if="error" class="error-message">
                    {{ error.message || error }}
                </div>

                <!-- 連接狀態 -->
                <div
                    class="connection-status"
                    :class="{ connected: isLoggedIn }"
                >
                    {{ isLoggedIn ? '已連接' : '連接中...' }}
                </div>

                <!-- 消息列表 -->
                <div class="messages-container">
                    <div
                        v-for="message in messages"
                        :key="message.id"
                        class="message-wrapper"
                        :class="{ 'message-self': message.isSelf }"
                    >
                        <div class="message">
                            <div class="message-sender" v-if="!message.isSelf">
                                {{ message.senderId }}
                            </div>
                            <div class="message-content">
                                {{ message.text }}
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

                <!-- 輸入區域 -->
                <div class="input-area">
                    <input
                        v-model="newMessage"
                        @keyup.enter="sendMessage"
                        type="text"
                        placeholder="輸入消息..."
                        :disabled="!isLoggedIn"
                    />
                    <button
                        @click="sendMessage"
                        :disabled="!isLoggedIn || !newMessage.trim()"
                    >
                        發送
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .content {
        width: 100%;
        height: 100%;
    }
}

.current-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.current-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.connection-status {
    padding: 8px;
    text-align: center;
    background-color: #f5f5f5;
    color: #666;
}

.connection-status.connected {
    background-color: #e6f7e6;
    color: #28a745;
}

.messages-container {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.message-wrapper {
    display: flex;
    margin-bottom: 8px;
}

.message-self {
    justify-content: flex-end;
}

.message {
    max-width: 70%;
    padding: 8px 12px;
    border-radius: 12px;
    background: #f0f0f0;
}

.message-self .message {
    background: #007bff;
    color: white;
}

.message-sender {
    font-size: 12px;
    color: #666;
    margin-bottom: 4px;
}

.message-time {
    font-size: 10px;
    color: #999;
    margin-top: 4px;
    text-align: right;
}

.input-area {
    padding: 16px 20px 52px 20px;
    border-top: 1px solid #eee;
    display: flex;
    gap: 8px;
}

.input-area input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 20px;
    outline: none;
}

.input-area input:focus {
    border-color: #007bff;
}

.input-area button {
    padding: 8px 16px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 20px;
    cursor: pointer;
}

.input-area button:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.error-message {
    padding: 8px;
    background-color: #fff3f3;
    color: #dc3545;
    text-align: center;
}
</style>
