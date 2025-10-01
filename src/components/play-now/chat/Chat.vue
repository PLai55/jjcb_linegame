<script setup>
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import FriendsList from '@/components/play-now/chat/FriendsList.vue';
import PrivateChat from '@/components/play-now/chat/PrivateChat.vue';
import PublicChat from '@/components/play-now/chat/PublicChat.vue';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { defineAsyncComponent, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { useFriendStore } from '@/stores/useFriendStore';
import {
    isSoundsOpen,
    normalBtnSound,
    setSound,
    subMenuBtnSound
} from '@/utils/soundsManager';
const props = defineProps({
    navigateToPage: Function,
    setReturnable: Function,
    pageData: Object,
    activeTabProp: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['openPopupMidair', 'clearPageData']);
const { newFriendList } = storeToRefs(useFriendStore());
const tabs = ['公頻', '私訊', '好友'];
// 啟動聊天 WebSocket
const chatStore = useChatServiceStore();

const activeTab = ref(props.activeTabProp);
const selectedPrivateChat = ref(props.pageData);

const startPrivateChat = (user) => {
    selectedPrivateChat.value = user;
    activeTab.value = 1; // 切換到私訊頁
};

const handleChangeTab = (index) => {
    setSound(subMenuBtnSound, isSoundsOpen);
    activeTab.value = index;
};

async function connectToChat() {
    setSound(normalBtnSound, isSoundsOpen);
    showLoading();
    try {
        await chatStore.restart(3);
    } catch (err) {
        console.error('error');
    } finally {
        hideLoading();
    }
}

onMounted(() => {
    // 如果有 userData，則開啟私訊
    if (props.pageData?.userData) {
        startPrivateChat(props.pageData.userData);
    }
});
</script>
<template>
    <div
        class="max-w-[450px] w-[90%] mx-auto flex flex-col items-center gap-y-3 h-full pt-3 relative"
    >
        <!-- 分頁切換按鈕 -->
        <div class="tabs w-full flex mx-auto gap-3 text-sm">
            <button
                v-for="(tab, index) in tabs"
                :key="index"
                :class="{ active: activeTab === index }"
                class="tab_button"
                @click="handleChangeTab(index)"
            >
                {{ tab }}
                <NotificationDot
                    v-if="newFriendList.length > 0 && tab === '好友'"
                    class="-top-1 -right-1"
                ></NotificationDot>
            </button>
        </div>

        <div v-if="activeTab !== 2" class="w-full flex justify-center">
            <span
                v-if="chatStore.isConnected"
                class="block w-full bg-[#FFE7C4] text-[#333333] p-2 rounded-[8px] font-medium"
            >
                已連線
            </span>
            <div
                v-else
                class="w-full flex items-center justify-center bg-white rounded-lg border p-2 relative"
            >
                <span class="text-red-500">連線失敗</span>
                <button
                    type="button"
                    class="bg-green-500 text-white rounded-[100px] py-[5px] px-[10px] absolute right-1"
                    @click="connectToChat"
                >
                    重新連線
                </button>
            </div>
        </div>
        <div v-else-if="!chatStore.isConnected && activeTab !== 2">
            連線失敗
        </div>

        <!-- 根據 activeTab 切換對應元件 -->
        <PublicChat
            v-if="activeTab === 0"
            @startPrivateChat="startPrivateChat"
        />
        <PrivateChat
            v-else-if="activeTab === 1"
            @startPrivateChat="startPrivateChat"
            :selectedUser="selectedPrivateChat"
        />
        <FriendsList
            v-else-if="activeTab === 2"
            :navigateToPage="props.navigateToPage"
            :setReturnable="props.setReturnable"
            @startPrivateChat="startPrivateChat"
            :location="'chat'"
        />
    </div>
</template>
<style scoped>
.tabs button {
    flex: 1;
    padding: 8px;
    border: none;
    border-radius: 8px;
    color: white;
    cursor: pointer;

    background-image: linear-gradient(to bottom, #c69f88, #b48069);
    display: block;
    padding: 10px 5px;
    border-radius: 8px;
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
    box-shadow:
        0 3px 5px 0 rgba(0, 0, 0, 0.32),
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247);
}

.tabs button.active {
    color: white;
    background-image: linear-gradient(to bottom, #4c2615, #ac692e);
    box-shadow:
        inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
        inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2),
        0 3px 5px 0 rgba(0, 0, 0, 0.32);
    background-color: #4b2b31;
}
</style>
