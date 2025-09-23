<script setup>
import { onMounted } from 'vue';
import noEventImage from '@/assets/images/official/event_delay.webp';

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};
onMounted(() => {
    scrollToTop();
});
</script>
<template>
    <section class="w-full">
        <div class="text-white rounded-xl xl:mt-16 mb-5 w-full">
            <img :src="noEventImage" alt="" class="mx-auto" />
        </div>
    </section>
</template>
<style scoped>
.event-QA-section ul {
    margin-bottom: 10px;
}
</style>
