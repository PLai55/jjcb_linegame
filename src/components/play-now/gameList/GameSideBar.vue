<script setup>
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { watch } from 'vue';

const props = defineProps({
    menu: {
        type: Array,
        required: true
    }
});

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
    <ul class="flex flex-col gap-y-4 sticky top-2">
        <li
            v-for="(game, index) in props.menu"
            :key="`gameTypeIndex__${index}`"
            class="flex flex-col items-center border rounded-lg px-6 py-1 shadow-md cursor-pointer"
            :class="[
                model === game.type
                    ? 'bg-active text-[#CA3045]'
                    : 'bg text-gray-850'
            ]"
            @click="model = game.type"
        >
            <img :src="game.type_pic" alt="" class="w-8 h-8" />
            <span>{{ game.type_name }}</span>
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
