<script setup>
const props = defineProps({
    items: {
        type: Array,
        required: true
    },
    isTopLevel: {
        type: Boolean,
        default: true // 預設為第一層
    }
});
</script>

<template>
    <ol
        :class="isTopLevel ? 'list-decimal' : 'list-disc pl-6'"
        class="lg:w-2/3 flex flex-col items-start gap-y-3 pl-10 pr-4 lg:px-0"
    >
        <li
            v-for="(item, index) in items"
            :key="`recursive-item-${index}`"
            class="w-full text-left text-coffee text-shadow text-shadow-subtitle"
        >
            <div v-if="typeof item === 'string'">
                {{ item }}
            </div>

            <div v-else>
                <p class="mb-2">{{ Object.keys(item)[0] }}</p>
                <OperateRecursiveList
                    :items="item[Object.keys(item)[0]]"
                    :is-top-level="false"
                />
            </div>
        </li>
    </ol>
</template>
