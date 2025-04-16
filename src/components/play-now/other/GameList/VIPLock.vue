<script setup>
import { Lock } from 'lucide-vue-next';

const props = defineProps({
    vip: {
        type: Number,
        required: true
    }
});
</script>
<template>
    <!-- VIP限制 -->
    <div
        class="absolute right-2 bottom-0 flex items-center px-2 rounded-md bg-gradient-yellow"
    >
        <Lock class="w-3 h-3 mr-0.5" />
        <span class="text-xs font-bold">VIP{{ props.vip }}</span>
    </div>
</template>
