<script setup>
const props = defineProps({
    startTime: String,
    endTime: String
});
</script>
<template>
    <div class="pt-3 xl:pt-0">
        <p class="flex flex-col xl:flex-row items-center">
            <span class="text-3xl font-bold text-shadow-subtitle">
                活動時間：
            </span>
            <span class="text-2xl">
                {{ startTime }} ~
                <br class="block xs:hidden" />
                {{ endTime }}
            </span>
        </p>
    </div>
</template>
