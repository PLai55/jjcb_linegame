<script setup>
import DuplicateLoginPopup from '@/components/play-now/popup/DuplicateLoginPopup.vue';
import { useOrientation } from '@/composables/useOrientation';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { watch } from 'vue';
import { RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
const { open } = usePoup();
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
    /* background-image: url('@/assets/images/official/gold-silver-bg.webp'); */
    background: #000;
}
</style>
