<script setup>
import { useTemplateRef } from 'vue';

const props = defineProps({
    menu: {
        type: Object,
        required: true
    }
});
const menuRef = useTemplateRef('menuRef');
defineExpose({ menuRef });
</script>
<template>
    <div ref="menuRef" class="flex flex-col gap-y-2.5">
        <div class="flex items-center gap-x-2">
            <img
                class="w-10"
                src="@/assets/images/play-now/game_type_03.png"
                alt=""
            />
            <span class="text-gray-850">{{ menu.title }}</span>
            <span class="text-[#666666] ml-auto cursor-pointer">全部</span>
        </div>
        <div
            v-for="(child, index) in props.menu.children"
            :key="`menuIndex__${index}`"
            class="px-4 bg-gray-100 shadow-md rounded-2xl border border-transparent flex justify-center items-center gap-4 cursor-pointer"
        >
            <div class="flex flex-col items-center">
                <img class="max-w-32" :src="child.logo" alt="" />
                <span class="text-gray-850 tracking-wider">
                    {{ child.name }}
                </span>
            </div>
            <img :src="child.image" class="max-w-40" alt="" />
        </div>
    </div>
</template>
