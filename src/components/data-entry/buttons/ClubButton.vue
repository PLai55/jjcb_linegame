<script setup>
import { computed, useAttrs } from 'vue';

const attrs = useAttrs();
const type = computed(() => {
    switch (attrs.type) {
        case 'primary':
            return 'guild-btn-primary';
        case 'secondary':
            return 'guild-btn-secondary';
    }
});

const size = computed(() => {
    switch (attrs.size) {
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
            class="guild-btn"
            :disabled="attrs.disabled"
            :class="[type, size, $attrs.class]"
            style="text-shadow: 1px 2px #000"
        >
            {{ attrs.text }}
        </button>
    </div>
</template>
