<script setup>
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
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

const changeTab = (type) => {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }

    activeTab.value = type;
};
</script>
<template>
    <div class="px-4">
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
                @click="changeTab(item.type)"
            >
                {{ item.text }}
            </li>
        </ul>
    </div>
</template>
<style scoped></style>
