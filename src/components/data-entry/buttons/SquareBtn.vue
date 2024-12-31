<script setup>
import coinIcon from '@/assets/images/play-now/icon-coin-01.png';
import GenericBtn from './GenericBtn.vue';
import { computed } from 'vue';

const emits = defineEmits(['btnFn']);

const props = defineProps({
    btnFn: Function
});
</script>

<template>
    <button
        type="button"
        class="square w-[100px] gap-1 flex justify-center items-center flex-col text-[#452201] rounded-[12px] py-2 px-4"
        @click="btnFn"
    >
        <slot></slot>
    </button>
</template>

<style scoped>
.square {
    background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
    box-shadow:
        0 8px 5px 0 rgba(1, 1, 1, 0.25),
        inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
        inset 0 2px 1px 0 #fafafa;
}
.text {
    font-weight: 800;
}
</style>
