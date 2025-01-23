<script setup>
const props = defineProps({
    tabList: {
        required: true
    }
});

const model = defineModel();
</script>
<template>
    <ul class="w-full flex justify-around mt-10">
        <li
            v-for="(tab, index) in tabList"
            :key="`tabIndex__${index}`"
            class="relative p-4 after:absolute after:content-[''] after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:bg-gradient-pinkRose after:w-20 after:h-2 after:rounded-t-xl after:hover:block text-shadow-subtitle text-coffee font-extrabold cursor-pointer"
            :class="{
                'after:hidden': model.label !== tab.label,
                'after:block': model.label === tab.label
            }"
            @click="model = tab"
        >
            {{ tab.label }}
        </li>
    </ul>
</template>
