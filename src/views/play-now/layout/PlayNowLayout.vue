<script setup>
import { useOrientation } from '@/composables/useOrientation';
import { RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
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
