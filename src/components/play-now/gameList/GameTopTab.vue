<script setup>
import { ref } from 'vue';

const tabs = [
    {
        text: '熱門',
        type: 0
    },
    {
        text: '最近',
        type: 1
    },
    {
        text: '收藏',
        type: 2
    }
];

const activeTab = ref(tabs[0].type);
</script>
<template>
    <ul class="flex justify-around items-center border-b">
        <li
            v-for="(item, index) in tabs"
            :key="`gameTabIndex__${index}`"
            class="py-2 px-4 cursor-pointer border-b-4"
            :class="[
                activeTab === item.type
                    ? 'text-[#CA3045]  border-b-[#CA3045]'
                    : 'text-gray-500  border-b-transparent'
            ]"
            @click="activeTab = item.type"
        >
            {{ item.text }}
        </li>
    </ul>
</template>
<style scoped></style>
