<template>
    <img :src="iconSource" alt="圖示" :class="activeIcon" />
</template>

<script setup>
import activities from '@/assets/images/play-now/icon-bottom-activities.webp';
import chat from '@/assets/images/play-now/icon-bottom-chat.webp';
import gift from '@/assets/images/play-now/icon-bottom-gift.webp';
import mail from '@/assets/images/play-now/icon-bottom-mail.webp';
import profile from '@/assets/images/play-now/icon-bottom-profile.webp';
import shop from '@/assets/images/play-now/icon-bottom-shop.webp';
import guild from '@/assets/images/play-now/icon-bottom-guild.webp';
import { computed } from 'vue';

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
        shop: shop,
        mail: mail,
        guild: guild
    };

    return sources[props.target];
});
</script>

<style scoped>
.deactive {
    filter: brightness(0.8);
}
</style>
