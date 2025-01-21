<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
    <div class="play-now-bg h-dvh w-full mx-auto text-center overflow-hidden">
        <RouterView />
    </div>
</template>

<style scoped>
.play-now-bg {
    background-image: url('@/assets/images/official/official-bg.jpg');
}
</style>
