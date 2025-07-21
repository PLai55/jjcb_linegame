<script setup>
import { useOrientation } from '@/composables/useOrientation';
import { RouterView } from 'vue-router';

const { wrapperClass } = useOrientation();
</script>

<template>
    <div class="bg-[#fbfbfb] h-dvh w-full overflow-hidden">
        <div class="mx-auto" :class="wrapperClass">
            <RouterView />
        </div>
    </div>
</template>

<style scoped></style>
