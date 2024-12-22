<script setup>
const props = defineProps({
    title: String
});
</script>

<template>
    <div class="pt-[12px]">
        <div class="divider w-full h-[30px] mb-[16px] relative">
            <div
                v-if="title"
                class="area-title min-w-[56px] h-full bg-cover rounded-[100px] absolute left-1/2 top-0 flex justify-center items-center flex-row py-0 px-[25px] text-[18px] font-normal text-[#ffffff] transform -translate-x-1/2 backdrop-blur-[2px] whitespace-nowrap"
            >
                {{ title }}
            </div>
        </div>
    </div>
</template>

<style scoped>
.area-title {
    background-color: #f5537f;
}

.divider:before {
    content: '';
    width: 100%;
    height: 1px;
    background-image: linear-gradient(
        90deg,
        rgba(255, 209, 139, 0) 0%,
        rgba(255, 209, 139, 1) 50%,
        rgba(255, 209, 139, 0) 100%
    );
    display: block;
    position: absolute;
    top: 50%;
    left: 0;
    -webkit-transform: translate(0, -50%);
    transform: translate(0, -50%);
}
</style>
