import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';
import { useUserInfoStore } from './useUserInfoStore';

export const useChatServiceStore = defineStore('chatService', () => {
    const uStore = useUserInfoStore();

    let chatServiceWS = null;
    const isConnected = ref(false);
    const isFirstLoad = ref(true);
    // 私訊：當前私訊頻道 & 訊息
    const currentPrivateId = ref(null);
    const currentPrivateMessage = reactive({
        channelId: null,
        isConfirm: false, //接受私訊
        isLeave: false, // 離開私訊
        isHistory: false, // 是否是歷史訊息
        messages: []
    });

    // 聊天訊息總集
    const messages = reactive({
        // 公頻
        publicChannel: [],
        // 私頻
        privateChannel: [],
        // 陌生訊息
        unknownMessages: []
    });

    /** 與後端 websocket 建立連線 */
    function start() {
        if (chatServiceWS) return;

        const token = uStore.officialProfile.token;
        const scheme = window.location.protocol === 'http:' ? 'ws' : 'wss';
        const domain = import.meta.env.VITE_CHAT_SERVICE_DOMAIN;
        const wsConnPath = 'chatservice.ws';

        chatServiceWS = new WebSocket(
            `${scheme}://${domain}/${wsConnPath}?token=${token}`
        );

        // 開啟連線
        chatServiceWS.onopen = () => {
            console.info('[ChatService]: ws connected.');
            isConnected.value = true;
        };

        // 收到訊息
        chatServiceWS.onmessage = (event) => {
            console.info('[ChatService]: ws receive new message:', event.data);
            processMessage(event.data);
        };

        // 關閉
        chatServiceWS.onclose = () => {
            console.info('[ChatService]: ws closed.');
            isConnected.value = false;
            chatServiceWS = null;
        };

        // 錯誤
        chatServiceWS.onerror = (event) => {
            console.error('[ChatService]: ws occur error.', event);
        };
    }

    /** 中斷連線 */
    function stop() {
        if (!chatServiceWS) return;
        if (
            chatServiceWS.readyState === WebSocket.CLOSING ||
            chatServiceWS.readyState === WebSocket.CLOSED
        ) {
            return;
        }
        chatServiceWS.close();
        chatServiceWS = null;
        isConnected.value = false;
    }

    /** 與chat service serve重新進行ws連線 */
    async function restart() {
        // 每1秒重試一次
        do {
            stop();

            await new Promise((resolve) => {
                setTimeout(() => {
                    resolve();
                }, 1000);
            });

            start();
        } while (!chatServiceWS || chatServiceWS.readyState !== WebSocket.OPEN);
    }

    /** 處理收到的訊息 */
    function processMessage(data) {
        const msg = JSON.parse(data);

        if (msg.id === 'notifymessage') {
            processNotifyMessage(msg);
            return;
        }
        if (!msg.payload || msg.payload === 'null') return;

        const parsePayload = JSON.parse(msg.payload);
        const channelId = parsePayload.channel_id;

        switch (msg.id) {
            // 公頻歷史訊息
            case 'cwct_publicchat':
                processPubilcHistoryMessage(parsePayload);
                break;
            // 私訊列表
            case 'cwct_privatechatlist':
                messages.privateChannel = parsePayload;
                break;

            // 公頻 or 私頻訊息
            case 'ctwc_saytochannel':
                if (channelId === 'publicChannel') {
                    messages.publicChannel.push(parsePayload);
                } else {
                    if (channelId === currentPrivateMessage.channelId) {
                        currentPrivateMessage.messages.push(parsePayload);
                    }
                }
                break;

            // 公頻發話
            case 'cwct_sayto':
                if (channelId === 'publicChannel') {
                    messages.publicChannel.push(parsePayload);
                }
                break;

            // 邀請私訊
            case 'cwct_inviteto':
                currentPrivateMessage.channelId = channelId;
                currentPrivateMessage.isConfirm = false;
                currentPrivateMessage.isLeave = false;
                currentPrivateMessage.isHistory = false;
                currentPrivateMessage.messages = [];
                break;

            // 收到私訊邀請
            case 'ctwc_invitetochannel':
                messages.unknownMessages.push(parsePayload);
                break;

            // 確認接收私訊
            case 'ctwc_confirmtothechannel':
                currentPrivateMessage.channelId = channelId;
                currentPrivateMessage.isConfirm = true;
                currentPrivateMessage.isLeave = false;
                messages.unknownMessages = [];
                break;

            // 私訊歷史訊息
            case 'cwct_privatechatcontent':
                currentPrivateMessage.messages = parsePayload.map((msg) => {
                    return {
                        ...JSON.parse(msg.content)
                    };
                });
                currentPrivateMessage.isHistory = true;
                break;

            // 自己離開私訊
            case 'cwct_leaveto':
                currentPrivateMessage.isLeave = true;
                currentPrivateMessage.isConfirm = false;
                currentPrivateMessage.messages = [];
                break;
            // 確認進入某頻道
            case 'cwct_confirmto':
                currentPrivateMessage.isHistory = false;
                currentPrivateMessage.isLeave = false;
                currentPrivateMessage.messages = [];
                break;
            // 對方離開私聊
            case 'ctwc_leavetochannel':
                if (channelId === currentPrivateMessage.channelId) {
                    currentPrivateMessage.isLeave = true;
                }
                break;
            default:
                console.warn(
                    `[ChatService]: 未知的事件: ${msg.id}`,
                    parsePayload
                );
                break;
        }
    }

    /** 處理公頻歷史訊息 */
    function processPubilcHistoryMessage(msgs) {
        if (!msgs.length) {
            return;
        }
        msgs.forEach((msg) => {
            const parseMsg = JSON.parse(msg);
            messages.publicChannel.push(parseMsg);
        });
    }

    /** 送出訊息給後端 */
    function sendMessage(payload) {
        if (!chatServiceWS || chatServiceWS.readyState !== WebSocket.OPEN) {
            console.warn('[ChatService]: WebSocket 未連線，無法發送訊息');
            return;
        }
        chatServiceWS.send(JSON.stringify(payload));
    }

    /** 設定當前私訊對象(例如對象資訊) */
    function setCurrentPriavteChat(data) {
        currentPrivateMessage.userId = data.sender_id;
        currentPrivateMessage.userName = data.sender_name;
    }

    function processNotifyMessage(data) {
        const subject = data.subject;
        switch (subject) {
            case 'mail':
                uStore.getNewNotify(subject);
                break;
            default:
                console.warn(`[ChatService]: 未知的通知事件: ${subject}`);
                break;
        }
    }

    return {
        // state
        isFirstLoad,
        isConnected,
        messages,
        currentPrivateId,
        currentPrivateMessage,

        // actions
        start,
        stop,
        restart,
        sendMessage,
        setCurrentPriavteChat
    };
});
