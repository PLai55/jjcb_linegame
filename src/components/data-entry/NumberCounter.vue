<script setup>
import { formatWithCommas } from '@/utils/common';
import { ref, watch } from 'vue';
const props = defineProps({
    start: {
        type: Number,
        default: 0
    },
    end: {
        type: Number,
        required: true
    },
    duration: {
        type: Number,
        default: 1000
    }
});

const animatedValue = ref(props.start);
const startTime = ref(null);

const animate = (timestamp) => {
    if (!startTime.value) startTime.value = timestamp;
    const progress = Math.min(
        (timestamp - startTime.value) / props.duration,
        1
    );
    animatedValue.value = Math.round(
        props.start + progress * (props.end - props.start)
    );

    if (progress < 1) {
        requestAnimationFrame(animate);
    }
};

watch(
    () => props.end,
    () => {
        startTime.value = null;
        requestAnimationFrame(animate);
    },
    { immediate: true }
);
</script>

<template>
    <span>{{ formatWithCommas(animatedValue) }}</span>
</template>
