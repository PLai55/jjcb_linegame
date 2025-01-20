<script setup>
import SquareBtn from '@/components/data-entry/buttons/SquareBtn.vue';
const props = defineProps({
    src: [String, URL],
    text: String
});
</script>

<template>
    <SquareBtn>
        <div class="flex flex-col p-2">
            <img
                :src="props.src"
                :alt="props.text"
                class="h-[60px] object-contain mx-auto"
            />
            <div class="text-[20px] font-extrabold">{{ props.text }}</div>
        </div>
    </SquareBtn>
</template>
