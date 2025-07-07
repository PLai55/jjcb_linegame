<script setup>
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { watch } from 'vue';

const typeList = [
    {
        text: 'HOT',
        image: new URL(
            '@/assets/images/play-now/game_type_01.png',
            import.meta.url
        ).href,
        type: 1
    },
    {
        text: '體驗',
        image: new URL(
            '@/assets/images/play-now/game_type_02.png',
            import.meta.url
        ).href,
        type: 2
    },
    {
        text: '電子',
        image: new URL(
            '@/assets/images/play-now/game_type_03.png',
            import.meta.url
        ).href,
        type: 3
    },
    {
        text: '棋牌',
        image: new URL(
            '@/assets/images/play-now/game_type_04.png',
            import.meta.url
        ).href,
        type: 4
    },
    {
        text: '捕魚',
        image: new URL(
            '@/assets/images/play-now/game_type_05.png',
            import.meta.url
        ).href,
        type: 5
    },
    {
        text: '真人',
        image: new URL(
            '@/assets/images/play-now/game_type_06.png',
            import.meta.url
        ).href,
        type: 6
    }
];

const model = defineModel();

watch(
    () => model.value,
    () => {
        if (isSoundsOpen.value) {
            menuBtnSound.currentTime = 0;
            menuBtnSound.play();
        }
    }
);
</script>
<template>
    <ul class="flex flex-col gap-y-4">
        <li
            v-for="(item, index) in typeList"
            :key="`gameTypeIndex__${index}`"
            class="flex flex-col items-center border rounded-lg px-6 py-1 shadow-md cursor-pointer"
            :class="[
                model === item.type
                    ? 'bg-active text-[#CA3045]'
                    : 'bg text-gray-850'
            ]"
            @click="model = item.type"
        >
            <img :src="item.image" alt="" class="w-8 h-8" />
            <span>{{ item.text }}</span>
        </li>
    </ul>
</template>
<style scoped>
.bg {
    background: linear-gradient(180deg, #ffffff 0%, #fff2e3 100%);
}

.bg-active {
    background: linear-gradient(180deg, #ffffff 0%, #ffdede 100%);
}
</style>
