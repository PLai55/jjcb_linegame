<script setup>
const props = defineProps({
    text: {
        type: String,
        default: '確認'
    },
    btnFn: Function
});
</script>

<template>
    <div class="flex justify-center items-center flex-row">
        <button
            type="button"
            class="square w-[120px] h-[120px] flex justify-center items-center flex-row text-[#452201] rounded-[16px] py-0 px-[8px] text-[18px] font-extrabold font-stretch-90"
            @click="btnFn"
        >
            <div class="text">{{ props.text }}</div>
        </button>
    </div>
</template>

<style scoped>
.square {
    background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
    box-shadow:
        0 8px 16px 0 rgba(69, 34, 1, 0.32),
        inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
        inset 0 2px 1px 0 #fafafa;
    text-shadow: 1px 1px 0 #fff8e4;
}
</style>
