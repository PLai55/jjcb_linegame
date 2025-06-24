<script setup>
import DuplicateLoginPopup from '@/components/play-now/popup/DuplicateLoginPopup.vue';
import { useLineLogin } from '@/composables/useLineLogin';
import { useOrientation } from '@/composables/useOrientation';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { onBeforeUnmount, watch } from 'vue';
import { RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
const { open } = usePoup();
const { handleLogout } = useLineLogin();
const { isDuplicateLogin } = storeToRefs(useUserInfoStore());

// 監聽是否有重複登入
watch(
    () => isDuplicateLogin.value,
    (newValue) => {
        if (newValue) {
            open(DuplicateLoginPopup);
        }
    }
);

const handleUnload = (event) => {
    event.preventDefault();
    handleLogout();
};

window.addEventListener('beforeunload', handleUnload);

onBeforeUnmount(() => {
    window.removeEventListener('beforeunload', handleUnload);
});
</script>

<template>
    <div class="play-now-bg h-dvh w-full overflow-hidden">
        <div class="mx-auto" :class="wrapperClass">
            <RouterView />
        </div>
    </div>
</template>

<style scoped>
.play-now-bg {
    background-image: url('@/assets/images/official/official-bg.jpg');
}
</style>
