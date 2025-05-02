<script setup>
import { useOrientation } from '@/composables/useOrientation';
import { RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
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
