<script setup>
import { defineAsyncComponent, ref } from 'vue';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import PublicChat from '@/components/play-now/chat/PublicChat.vue';
import PrivateChat from '@/components/play-now/chat/PrivateChat.vue';
import FriendsList from '@/components/play-now/chat/FriendsList.vue';

const props = defineProps({
    navigateToPage: Function,
    setReturnable: Function
});

const emit = defineEmits(['openPopupMidair']);

const tabs = ['公頻', '私訊', '好友'];
// 啟動聊天 WebSocket
const chatStore = useChatServiceStore();

const activeTab = ref(0);
const selectedPrivateChat = ref(null);

const startPrivateChat = (user) => {
    selectedPrivateChat.value = user;
    activeTab.value = 1; // 切換到私訊頁
};

const showVIPInfo = () => {
    emit(
        'openPopupMidair',
        'VIP',
        defineAsyncComponent(
            () => import('@/components/play-now/vip/VipInfo.vue')
        )
    );
};
</script>
<template>
    <div
        class="max-w-430 w-10/12 mx-auto flex flex-col items-center gap-y-2 h-full"
    >
        <!-- 分頁切換按鈕 -->
        <div class="tabs w-full flex mx-auto gap-3 text-sm mt-8">
            <button
                v-for="(tab, index) in tabs"
                :key="index"
                :class="{ active: activeTab === index }"
                class="tab_button"
                @click="activeTab = index"
            >
                {{ tab }}
            </button>
        </div>

        <div
            v-if="chatStore.isConnected && activeTab !== 2"
            class="w-full py-2 text-coffee flex justify-center bg-white rounded-lg"
        >
            {{ chatStore.isConnected ? '已連線' : '連接中...' }}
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
            @openPopupMidair="showVIPInfo"
        />
    </div>
</template>
