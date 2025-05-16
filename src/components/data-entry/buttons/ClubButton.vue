<script setup>
import { computed, useAttrs } from 'vue';

const attrs = useAttrs();
const type = computed(() => {
    switch (attrs.type) {
        case 'primary':
            return 'club-btn-primary';
        case 'secondary':
            return 'club-btn-secondary';
    }
});

const size = computed(() => {
    switch (attrs.size) {
        case 'xs':
            return 'w-20';
        case 'sm':
            return 'w-28';
        case 'md':
            return 'w-40';
    }
});
</script>
<template>
    <div class="relative">
        <button
            type="button"
            class="club-btn"
            :disabled="attrs.disabled"
            :class="[type, size, $attrs.class]"
            style="text-shadow: 1px 2px #000"
        >
            {{ attrs.text }}
        </button>
    </div>
</template>
