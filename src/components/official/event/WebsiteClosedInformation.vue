<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import sorryBanner from '@/assets/images/sorry-banner.png';

const isOpen = defineModel();
</script>
<template>
    <BasePopup
        v-model="isOpen"
        @close="isOpen = false"
        :is-a-d-popup="true"
        :is-official-popup="true"
    >
        <template #content>
            <img
                :src="sorryBanner"
                alt=""
                class="max-w-[1024px] w-[100%] mx-auto min-[400px]:w-[80vw]"
            />
        </template>
    </BasePopup>
</template>
<style lang="scss" scoped></style>
