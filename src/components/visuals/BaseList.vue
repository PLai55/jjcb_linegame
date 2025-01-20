<script setup>
const props = defineProps({
    list: {
        type: Array,
        required: true
    }
});

const model = defineModel();
</script>

<template>
    <div class="h-fit bg-gradient-purpleBlush px-4 rounded-xl py-4 xl:py-10">
        <ul
            class="flex flex-col justify-start gap-y-8 h-fit rounded-xl px-2 py-4"
        >
            <li
                v-for="(item, index) in list"
                :key="`listItem__${index}`"
                class="font-bold text-2xl text-white cursor-pointer px-2 py-4"
                :class="{
                    'border border-white rounded-2xl shadow-inner-white':
                        model.label === item.label
                }"
                @click="model = item"
            >
                {{ item.label }}
            </li>
        </ul>

        <slot name="default"></slot>
    </div>
</template>
