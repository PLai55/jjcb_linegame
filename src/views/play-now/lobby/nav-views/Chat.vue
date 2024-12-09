<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import AgoraRTM from 'agora-rtm-sdk';

// Agora 配置
const appId = 'e7637d4f81124f24bbb7560cf0412220';
const userId = '39199';
const token =
    '007eJxTYLC+KFn978h25oszmfmnmrracd+7/9K7THSJZG9y/AsWpS8KDKnmZsbmKSZpFoaGRiZpRiZJSUnmpmYGyWkGJoZGRkYGWZuD0hsCGRlW6YkyMjIwMTACIYjPymBsaWRsAgCpMBxU';

// Agora RTM 客戶端
const signalingEngine = ref(null);
const messages = ref([]);
const newMessage = ref('');
const isConnected = ref(false);
const error = ref(null);

const isLoggedIn = ref(false);
const initRTM = async () => {
    try {
        const rtm = new AgoraRTM.RTM(appId, userId);
        console.log('rtm init: ', rtm);

        // Log in to Signaling
        const result = await rtm.login({ token: token, userId: userId });
        console.log(result);
    } catch (status) {
        console.log('Error');
        console.log(status);
    }
    // try {
    //     // 1. 檢查 SDK 版本和必要參數
    //     console.log('RTM SDK 版本:', AgoraRTM.VERSION);
    //     if (!appId || !userId || !token) {
    //         throw new Error('必要參數缺失');
    //     }
    //     // 2. 初始化 RTM 客戶端
    //     const rtmClient = new AgoraRTM.RTM(appId, userId, {
    //         token: token
    //     });
    //     // 3. 確認 RTM 客戶端實例
    //     if (!rtmClient) {
    //         throw new Error('RTM 客戶端創建失敗');
    //     }
    //     console.log('RTM 客戶端創建成功');
    //     signalingEngine.value = rtmClient;
    //     // 4. 添加所有可能的事件監聽
    //     signalingEngine.value.addEventListener(
    //         'ConnectionStateChange',
    //         (state, reason) => {
    //             console.log('連接狀態變更:', {
    //                 state,
    //                 reason,
    //                 time: new Date().toISOString()
    //             });
    //         }
    //     );
    //     // 5. 監聽連接問題
    //     signalingEngine.value.addEventListener('Error', (error) => {
    //         console.error('RTM 錯誤:', {
    //             name: error.name,
    //             message: error.message,
    //             code: error.code
    //         });
    //     });
    //     // 6. 監聽 token 過期
    //     signalingEngine.value.addEventListener('TokenExpired', () => {
    //         console.warn('Token 已過期，需要更新');
    //     });
    //     // 7. 嘗試登入
    //     console.log('開始登入過程...');
    //     await signalingEngine.value.login();
    //     // 8. 登入成功後確認連接狀態
    //     console.log('登入完成，檢查連接狀態');
    //     // 9. 設置成功標誌
    //     isLoggedIn.value = true;
    //     console.log('初始化完成');
    //     return true;
    // } catch (err) {
    //     console.error('初始化連線 Agora 失敗，詳細信息:', {
    //         name: err.name,
    //         message: err.message,
    //         code: err.code,
    //         stack: err.stack,
    //         timestamp: new Date().toISOString()
    //     });
    //     isLoggedIn.value = false;
    //     error.value = err;
    //     return false;
    // }
};

// 使用方式
onMounted(async () => {
    const success = await initRTM();
    if (success) {
        console.log('Agora Success');
    } else {
        console.error('Agora Fail');
    }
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
    padding: 16px;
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
