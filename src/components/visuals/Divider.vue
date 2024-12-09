<script setup>
const props = defineProps({
    title: String
});
</script>

<template>
    <div class="pt-[12px]">
        <div class="divider w-full h-[24px] mb-[16px] relative">
            <div
                v-if="title"
                class="area-title min-w-[56px] h-full bg-cover rounded-[100px] absolute left-1/2 top-0 flex justify-center items-center flex-row py-0 px-[16px] text-[12px] font-extrabold text-[#fff8e4] transform -translate-x-1/2 backdrop-blur-[2px] font-stretch-90 whitespace-nowrap"
            >
                {{ title }}
            </div>
        </div>
    </div>
</template>

<style scoped>
.area-title {
    background-image: linear-gradient(135deg, #ff8700, #ff3700);
    box-shadow:
        0 8px 16px 0 rgba(251, 87, 35, 0.48),
        inset -2px -4px 2px 0 rgba(251, 141, 35, 0.72),
        inset 0 2px 1px 0 rgba(255, 253, 247, 0.48);
    text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
}

.divider:before {
    content: '';
    width: 100%;
    height: 1px;
    background-color: rgba(205, 194, 162, 0.48);
    display: block;
    position: absolute;
    top: 50%;
    left: 0;
    -webkit-transform: translate(0, -50%);
    transform: translate(0, -50%);
}
</style>
