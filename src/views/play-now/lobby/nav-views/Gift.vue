<script setup>
import { defineAsyncComponent } from 'vue';
import SendGift from './gift/SendGift.vue';

const emit = defineEmits(['openPopupMidair', 'close']);

const props = defineProps({
    activeTabProp: Number
});

const GiftReciveCenter = defineAsyncComponent(
    () => import('./gift/GiftReciveCenter.vue')
);
const GiftGiveCenter = defineAsyncComponent(
    () => import('./gift/GiftGiveCenter.vue')
);
</script>
<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <SendGift
            v-if="activeTabProp === 0"
            @openPopupMidair="
                (title, content, props) =>
                    emit('openPopupMidair', title, content, props)
            "
            @close="emit('close')"
        />
        <GiftGiveCenter v-else-if="activeTabProp === 1" />
        <GiftReciveCenter v-else-if="activeTabProp === 2" />
    </div>
</template>
