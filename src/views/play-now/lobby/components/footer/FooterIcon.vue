<template>
    <img :src="iconSource" alt="圖示" :class="activeIcon" />
</template>

<script setup>
import { ref, computed } from 'vue';
import activities from '@/assets/images/play-now/icon-bottom-activities.png';
import gift from '@/assets/images/play-now/icon-bottom-gift.png';
import chat from '@/assets/images/play-now/icon-bottom-chat.png';
import profile from '@/assets/images/play-now/icon-bottom-profile.png';
import shop from '@/assets/images/play-now/icon-bottom-shop.png';

const props = defineProps({
    target: {
        type: String,
        default: 'activities'
    },
    active: {
        type: Boolean,
        default: false
    }
});

const activeIcon = computed(() => {
    return props.active ? '' : 'deactive';
});

const iconSource = computed(() => {
    const sources = {
        activities: activities,
        gift: gift,
        chat: chat,
        profile: profile,
        shop: shop
    };

    return sources[props.target];
});
</script>

<style scoped>
.deactive {
    filter: brightness(0.8);
}
</style>
