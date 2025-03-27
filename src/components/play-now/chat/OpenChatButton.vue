<script setup>
const emit = defineEmits(['openChat']);
</script>
<template>
    <button
        class="bg-gradient-darkRed h-12 w-12 p-2 rounded-full flex flex-col items-center"
        type="button"
        @click="emit('openChat')"
    >
        <img
            class="w-full h-full"
            src="@/assets/images/play-now/icon-bottom-chat.webp"
            alt=""
        />
        <span class="text-xs text-warmBeige">聊天</span>
    </button>
</template>
