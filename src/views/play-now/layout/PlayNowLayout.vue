<script setup>
import { RouterView } from 'vue-router';
import { useOrientation } from '@/vue-hooks/useOrientation';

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
    background-image: url('@/assets/images/official/official-bg.jpg');
}
</style>
