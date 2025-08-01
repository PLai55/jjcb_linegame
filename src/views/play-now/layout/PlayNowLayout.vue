<script setup>
import PopupBox from '@/components/feedback/PopupBox';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair.vue';
import { useNotify } from '@/composables/useNotify';
import { useOrientation } from '@/composables/useOrientation';
import { usePopupManager } from '@/composables/usePopupManager';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { usePopupStore } from '@/stores/usePopupStore';
import { storeToRefs } from 'pinia';
import { watch } from 'vue';
import { onBeforeRouteUpdate, RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
const { notify } = storeToRefs(useChatServiceStore());
const { handleNotify } = useNotify();
const { closeAll } = usePopupStore();

// 初始化統一的 popup 管理
const popupManager = usePopupManager();
popupManager.provideToChildren();

// 監聽是否有重複登入
watch(
    () => notify.value,
    async (newNotify) => {
        const notifyKey = Object.keys(newNotify).find((key) => newNotify[key]);
        if (notifyKey) {
            await handleNotify(notifyKey);
            newNotify[notifyKey] = false;
        }
    },
    { immediate: true, deep: true }
);

onBeforeRouteUpdate(() => {
    closeAll();
    // 關閉所有 popup
    popupManager.closePopup();
    popupManager.closePopupMidair();
});
</script>

<template>
    <div class="bg h-dvh w-full overflow-hidden">
        <div class="mx-auto" :class="wrapperClass">
            <RouterView />
        </div>
        
        <!-- 統一的 Popup 組件 -->
        <PopupBox 
            v-bind="popupManager.popupBoxProps.value"
            @close="popupManager.closePopup"
            @openPopupMidair="popupManager.openPopupMidair"
        />
        
        <PopupBoxMidair 
            v-bind="popupManager.popupMidairProps.value"
            @close="popupManager.closePopupMidair"
            @openPopupMidair="popupManager.openPopupMidair"
        />
    </div>
</template>

<style scoped>
.bg {
    background: #8b6d5f;
    background: linear-gradient(
        180deg,
        rgba(139, 109, 95, 1) 0%,
        rgba(77, 52, 41, 1) 100%
    );
}
</style>
