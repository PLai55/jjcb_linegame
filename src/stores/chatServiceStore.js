import { defineStore, storeToRefs } from 'pinia';
import { useUserInfoStore } from './useUserInfoStore';
import { reactive, ref } from 'vue';

export const useChatServiceStore = defineStore('chatService', () => {
    const { officialProfile } = storeToRefs(useUserInfoStore());

    let chatServiceWS;

    const isConnected = ref(false);
    const currentPrivateId = ref(null);
    const currentPrivateMessages = ref([]);
    const messages = reactive({
        publicChannel: [],
        privateChannel: [],
        unknownMessages: []
    });
    /** 與chat service server進行ws連線 */
    function start() {
        if (chatServiceWS) {
            return;
        }

        const chatServiceConnInfo = {
            scheme: window.location.protocol === 'http:' ? 'ws' : 'wss',
            domain: ' lineplaymemberapi.9453vip.com', // lineplaymemberapi.9453vip.com
            wsConnPath: 'chatservice.ws',
            token: officialProfile.value.token
        };

        chatServiceWS = new WebSocket(
            `${chatServiceConnInfo.scheme}://${chatServiceConnInfo.domain}/${chatServiceConnInfo.wsConnPath}?token=${chatServiceConnInfo.token}`
        );
        // 開啟連線
        chatServiceWS.onopen = () => {
            console.info('[ChatService]: ws connected.');
            isConnected.value = true;
        };
        // 新訊息通知
        chatServiceWS.onmessage = (event) => {
            console.info(
                `[ChatService]: ws receive new message. msg: ${event.data}`
            );
            processMessage(event.data);
        };
        // 連線關閉時
        chatServiceWS.onclose = async () => {
            console.info('[ChatService]: ws closed.');
            // await restart();
        };
        // 連線發生錯誤
        chatServiceWS.onerror = (event) => {
            console.info(
                `[ChatService]: ws occur error. err: ${JSON.stringify(event)}`
            );
        };
    }

    /** 與chat service server ws中斷連線 */
    function stop() {
        if (!chatServiceWS) {
            return;
        }

        if (
            chatServiceWS.readyState === WebSocket.CLOSING ||
            chatServiceWS.readyState === WebSocket.CLOSED
        ) {
            chatServiceWS.close();
        }

        chatServiceWS = null;
    }

    /** 與chat service serve重新進行ws連線 */
    async function restart() {
        // 每1秒重試一次
        do {
            stop();
            // await init();
            // setTimeout(() => {
            //     start();
            // }, 1000);
            // await time.delay(1000);
        } while (!chatServiceWS || chatServiceWS.readyState !== WebSocket.OPEN);
    }

    /** 解析chat service server發送ws的新資訊 */
    function processMessage(data) {
        const msg = JSON.parse(data);

        if (msg.payload) {
            const parsePayload = JSON.parse(msg.payload);

            const channelId = parsePayload.channel_id;
            switch (msg.id) {
                case 'cwct_privatechatlist':
                    messages.privateChannel = parsePayload.reduce(
                        (acc, item) => {
                            acc[item.channel_id] = item;
                            return acc;
                        },
                        {}
                    );
                    break;
                case 'ctwc_saytochannel':
                    if (channelId === 'publicChannel') {
                        messages.publicChannel.push(parsePayload);
                    } else {
                        if (channelId === currentPrivateId.value) {
                            currentPrivateMessages.value.push(parsePayload);
                        }
                        // messages.privateChannel[channelId].push(parsePayload);
                    }
                    break;
                case 'cwct_sayto':
                    if (channelId === 'publicChannel') {
                        messages.publicChannel.push(parsePayload);
                    }
                    break;
                case 'cwct_inviteto':
                    currentPrivateId.value = channelId;
                    break;
                case 'ctwc_invitetochannel':
                    messages.unknownMessages.push(parsePayload);
                    break;
                case 'ctwc_confirmtothechannel':
                    currentPrivateId.value = channelId;
                    break;
                case 'cwct_privatechatcontent':
                    currentPrivateMessages.value = [...parsePayload];
                    break;
                case 'cwct_leaveto':
                    currentPrivateMessages.value = [];
                    break;
            }
        }
    }
    /** 發送特定的聊天訊息 */
    async function sendMessage(message) {
        if (!message) {
            return;
        }

        chatServiceWS.send(JSON.stringify(message));
    }

    return {
        isConnected,
        messages,
        currentPrivateId,
        currentPrivateMessages,
        sendMessage,
        start,
        stop
    };
});
