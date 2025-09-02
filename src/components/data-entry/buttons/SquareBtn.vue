<script setup>
const emits = defineEmits(['btnFn']);

const props = defineProps({
    btnFn: Function
});
</script>

<template>
    <button
        type="button"
        class="square w-[110px] gap-1 flex justify-center items-center flex-col text-[#452201] rounded-[8px] py-2 px-4"
        @click="btnFn"
    >
        <slot></slot>
    </button>
</template>

<style scoped>
.square {
    background-image: linear-gradient(to bottom, #fff, #fcf9f5);
    box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
}
.text {
    font-weight: 800;
}
</style>
