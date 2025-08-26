<script setup>
import { useCountdown } from '@/composables/useCountdown';
import { computed, onMounted, onUnmounted } from 'vue';
import ClubButton from './ClubButton.vue';

const props = defineProps({
    time: {
        type: Number,
        default: 3
    }
});

const emit = defineEmits(['submit']);
const { stop, reset, reminderTime } = useCountdown(props.time);

const confirmState = computed(() => {
    const isEnabled = reminderTime.value === 0;
    const text = isEnabled ? '確定' : `確定(${reminderTime.value})`;
    return { isEnabled, text };
});

onMounted(() => {
    reset(props.time);
});

onUnmounted(() => {
    stop();
});
</script>
<template>
    <ClubButton
        :type="confirmState.isEnabled ? 'confirm' : 'disabled'"
        :text="confirmState.text"
        :disabled="!confirmState.isEnabled"
        size="sm"
        @click="emit('submit')"
    />
</template>
