<script setup>
const props = defineProps({
    betList: Array
});
</script>

<template>
    <div class="test"></div>
    <li class="w-full flex justify-center items-center flex-row">
        <p class="w-[20%] text-[14px]">投注額</p>
        <p class="w-[20%] text-[14px]">收益額</p>
        <p class="w-[60%] text-[14px]">投注時間</p>
    </li>
    <ul v-for="(item, index) in betList" class="w-full">
        <li class="w-full flex justify-center items-center flex-row">
            <p class="w-[20%] text-[16px] font-extra-bold">
                {{ item.betAmount }}
            </p>
            <p class="w-[20%] text-[16px]">{{ item.winAmount }}</p>
            <p class="w-[60%] text-[12px]">{{ item.betTime }}</p>
        </li>
    </ul>
</template>

<style scoped></style>
