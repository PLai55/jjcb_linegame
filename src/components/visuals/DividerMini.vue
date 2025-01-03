<script setup>
const props = defineProps({
    bgColor: {
        type: String,
        default: 'bg-brightRed'
    }
});
</script>
<template>
    <div class="w-[88px] h-2 mx-auto top-0" :class="bgColor"></div>
</template>
