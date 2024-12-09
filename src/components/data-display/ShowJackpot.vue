<script setup>
import { computed } from 'vue';

const props = defineProps({
    count: Number,
    fontSize: {
        type: String,
        default: 'small',
        validator: (value) => ['big', 'small'].includes(value)
    }
});

const jackpotFontSizeClass = computed(() => {
    return props.fontSize === 'big' ? 'big-font-size' : 'small-font-size';
});

const topPositionClass = computed(() => {
    return props.fontSize === 'big' ? 'top-[-6px]' : '';
});

const formattedCount = computed(() => {
    if (props.count) {
        return props.count.toLocaleString();
    }
});
</script>

<template>
    <div
        class="show-jackpot bg-contain relative mx-auto"
        :class="topPositionClass"
    >
        <div
            class="count w-full h-full text-[#fff8e4] top-0 pt-[4px] pb-[12px] px-0 flex justify-center items-center flex-row font-extrabold"
            :class="jackpotFontSizeClass"
        >
            <span class="font-extrabold">{{ formattedCount }}</span>
        </div>
    </div>
</template>

<style scoped>
.show-jackpot {
    background-image: url(@/assets/images/play-now/jackpot-bg.png);
    background-size: 100% 100%;

    .count {
        font-stretch: 90%;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
    }

    .big-font-size {
        font-size: 24px;
    }

    .small-font-size {
        font-size: 12px;
        padding-top: 7px;
    }
}
</style>
