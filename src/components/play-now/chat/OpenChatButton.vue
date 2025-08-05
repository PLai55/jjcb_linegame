<script setup>
const emit = defineEmits(['openChat']);
</script>
<template>
    <button
        class="w-12 rounded-full flex flex-col items-center"
        type="button"
        @click="emit('openChat')"
    >
        <img
            class="w-full h-full"
            src="@/assets/images/play-now/chat.webp"
            alt=""
        />
    </button>
</template>
