<script setup>
const props = defineProps({
    topicData: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div class="relative max-w-[500px] px-4">
        <img
            class="w-full h-[230px] bg-white object-cover object-center rounded-t-3xl"
            :src="topicData.resolvedImage"
            loading="lazy"
            alt=""
        />
        <div class="absolute w-full px-4 -translate-x-10 bottom-10">
            <div
                class="px-4 py-2 bg-green-400 text-coffee text-shadow-subtitle text-left text-xl font-bold"
            >
                {{ topicData.title }}
            </div>
        </div>
        <div
            class="w-full flex justify-between items-end bg-white text-sm rounded-b-xl px-4 pt-8 pb-1"
        >
            <span class="font-bold">{{ topicData.date }}</span>
            <span class="font-bold">詳細內容 ></span>
        </div>
    </div>
</template>
