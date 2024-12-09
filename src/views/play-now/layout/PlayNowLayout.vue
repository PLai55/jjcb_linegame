<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
    <div class="play-now-bg w-full h-full text-center">
        <RouterView />
    </div>
</template>

<style scoped>
.play-now-bg {
    background-image: url('@/assets/images/official/official-bg.jpg');
}
</style>
