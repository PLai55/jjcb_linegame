import { defineStore, storeToRefs } from 'pinia';
import { useUserInfoStore } from './useUserInfoStore';
import { reactive, ref } from 'vue';

const chatServerMessageSubject = {
    message: 'message',
    sticker: 'sticker'
};

export const useChatServiceStore = defineStore('chatService', () => {
    const { officialProfile } = storeToRefs(useUserInfoStore());

    let chatServiceWS;
    const isConnected = ref(false);
    const messages = reactive({
        publicChannel: []
    });
    /** 與chat service server進行ws連線 */
    function start() {
        if (chatServiceWS) {
            return;
        }

        const chatServiceConnInfo = {
            scheme: window.location.protocol === 'http:' ? 'ws' : 'wss',
            domain:
                process.env.NODE_ENV === 'production'
                    ? 'memberapi.9453vip.com'
                    : 'localhost:8896',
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

    /** 與chat service server發送ws取得未讀取的資訊 */
    function sendGetUnreadMessages() {
        chatServiceWS.send(
            JSON.stringify({
                id: 'CWCT_UNREADCOUNT'
            })
        );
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
    function processMessage(data, createTime) {
        const msg = JSON.parse(data);

        switch (msg.id) {
            case 'ctwc_saytochannel':
                messages.publicChannel.push(JSON.parse(msg.payload));
                break;
        }
    }

    /** 與chat service server發送ws已讀所有的資訊 */
    function sendReadAllMessages() {
        chatServiceWS.send(
            JSON.stringify({
                id: 'CWCT_READNOTIFICATION'
            })
        );
    }

    /** 下面此區功能為預想先做起來的，目前沒有用到先將eslint關閉，未來有使用到eslint記得開啟檢查 */
    /* eslint-disable */

    /** 與chat service server發送ws已讀指定subject類型的所有資訊 */
    function sendReadAllSubjectMessages(subject) {
        // notice: 目前只有已讀全部訊息，沒有辦法針對單一類型訊息已讀，所以此處只能先用 readAllMessages，未來有實作再修改
        sendReadAllMessages();
    }

    /** 取得目前未讀的訊息數量 */
    function getUnreadMessageCount() {
        return unreadMessageCount.value;
    }

    /** 取得所有未讀的訊息 */
    function getAllUnreadMessages() {
        return Object.keys(chatServerMessageSubject).reduce(
            (messages, subject) => {
                return messages.concat(unreadMessages[subject]);
            },
            []
        );
    }

    /** 取得指定ubject所有未讀的訊息 */
    function getAllUnreadSubjectMessages(subject) {
        return unreadMessages[subject] || [];
    }
    /* eslint-enable */

    /** 向後台發送特定的聊天訊息 */
    async function sendMessage(message) {
        if (!message) {
            return;
        }

        chatServiceWS.send(JSON.stringify(message));
    }

    return {
        isConnected,
        messages,
        sendGetUnreadMessages,
        sendReadAllMessages,
        sendReadAllSubjectMessages,
        sendMessage,
        start,
        stop
    };
});
