<script setup>
import { computed, useAttrs } from 'vue';

const attrs = useAttrs();
const type = computed(() => {
    switch (attrs.type) {
        case 'primary':
            return 'club-btn-primary';
        case 'secondary':
            return 'club-btn-secondary';
        case 'confirm':
            return 'club-btn-confirm';
        case 'delete':
            return 'club-btn-delete';
        case 'disabled':
            return 'club-btn-disabled';
    }
});

const size = computed(() => {
    switch (attrs.size) {
        case 'xs':
            return 'w-20';
        case 'sm':
            return 'w-28';
        case 'md':
            return 'w-[120px]';
        case attrs.size:
            return `${attrs.size}`;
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
        >
            {{ attrs.text }}
        </button>
    </div>
</template>
