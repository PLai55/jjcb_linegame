<script setup>
import { useLocalStorage } from '@/composables/useLocalStorage';

const props = defineProps({
    gameItem: Object,
    records: Array
});
const emit = defineEmits(['refresh']);

const model = defineModel();

const removeRecord = (index) => {
    const filterRecords = [...props.records].filter(
        (item) => item.index !== index
    );
    useLocalStorage.write('gameRecord', filterRecords);
    emit('refresh');
};
</script>

<template>
    <div
        class="relative w-fit border border-gray-450 rounded-full px-3 py-1 cursor-pointer"
    >
        <p
            class="text-gray-450 max-w-40"
            :class="{ truncate: props.gameItem.name?.length > 10 }"
        >
            {{ props.gameItem.name }}
        </p>
        <img
            class="absolute -top-1/4 h-5 -right-2 cursor-pointer"
            src="@/assets/images/play-now/delete.png"
            alt="刪除"
            @mousedown.prevent
            @click.stop="removeRecord(props.gameItem.index)"
        />
    </div>
</template>
