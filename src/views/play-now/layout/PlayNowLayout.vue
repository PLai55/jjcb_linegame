<script setup>
import { useNotify } from '@/composables/useNotify';
import { useOrientation } from '@/composables/useOrientation';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { usePopupStore } from '@/stores/usePopupStore';
import { storeToRefs } from 'pinia';
import { watch } from 'vue';
import { onBeforeRouteUpdate, RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
const { notify } = storeToRefs(useChatServiceStore());
const { handleNotify } = useNotify();
const { closeAll } = usePopupStore();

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
});
</script>

<template>
    <div class="bg h-dvh w-full overflow-hidden">
        <div class="mx-auto" :class="wrapperClass">
            <RouterView />
        </div>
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
