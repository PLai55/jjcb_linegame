<script setup>
import SquareBtn from '@/components/data-entry/buttons/SquareBtn.vue';
const props = defineProps({
    src: String,
    text: String,
    amount: String
});
</script>

<template>
    <SquareBtn :class="'pl-0 pr-0'">
        <div class="w-full flex flex-col p-1 pt-3 pb-3">
            <div class="flex flex-row gap-1 mx-auto">
                <img
                    :src="props.src"
                    :alt="props.text"
                    class="h-[35px] object-contain"
                />
                <div class="text-[24px] font-extrabold">{{ props.text }}</div>
            </div>
            <div class="gradient-text-stroke">
                <div class="gradient-text text-[25px] font-extrabold">
                    {{ props.amount }}
                </div>
            </div>
        </div>
    </SquareBtn>
</template>

<style scoped>
.gradient-text {
    background-image: linear-gradient(to top, #e9ca66, #eee4bf);
    background-clip: text;
    color: transparent;
    filter: drop-shadow(1px 1px 0px #89494b) drop-shadow(1px 1px 0px #89494b)
        drop-shadow(1px 1px 0px #89494b);
}
.gradient-text-stroke {
    filter: drop-shadow(0px 0.5px 0px #9f5ab8)
        drop-shadow(0px -0.5px 0px #9f5ab8) drop-shadow(0.5px 0px 0px #9f5ab8)
        drop-shadow(-0.5px 0px 0px #9f5ab8);
}
</style>
