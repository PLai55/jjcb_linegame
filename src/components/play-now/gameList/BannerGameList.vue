<script setup>
import { computed, ref, useTemplateRef } from 'vue';

const props = defineProps({
    menu: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['select', 'selectAll']);

const menuRef = useTemplateRef('menuRef');
defineExpose({ menuRef });

const showCount = ref(5);

const isMoreButtonShow = computed(
    () => props.menu.list.length > showCount.value
);

const visibleList = computed(() => props.menu.list.slice(0, showCount.value));

const showMore = () => {
    showCount.value = Math.min(showCount.value + 15, props.menu.list.length);
};

const selectAll = (m) => {
    emit('selectAll', m);
};
</script>
<template>
    <div ref="menuRef">
        <div class="w-full flex items-center gap-x-2">
            <img class="max-w-10" :src="menu.pic" alt="" />
            <span class="text-gray-850">{{ menu.title }}</span>
            <span
                class="text-[#666666] ml-auto cursor-pointer"
                @click="selectAll(menu)"
            >
                全部
            </span>
        </div>
        <div
            v-for="(child, index) in visibleList"
            :key="`menuIndex__${index}`"
            class="my-4 bg-gray-100 shadow-md rounded-2xl border border-transparent flex justify-center items-center cursor-pointer"
            @click="emit('select', child)"
        >
            <div class="flex flex-col items-center">
                <img class="max-w-32" :src="child.logo_pic" alt="" />
                <span class="text-gray-850 tracking-wider">
                    {{ child.provider_shown_name }}
                </span>
            </div>
            <img :src="child.doll_pic" class="max-w-32" alt="" />
        </div>
    </div>
    <div
        v-if="isMoreButtonShow"
        class="flex justify-center items-center gap-x-4"
    >
        <p>{{ showCount }}/ {{ props.menu.list.length }}</p>
        <img
            src="@/assets/images/play-now/show-more.png"
            alt=""
            class="cursor-pointer"
            @click="showMore"
        />
    </div>
    <hr class="my-2" />
</template>
