<script setup>
const props = defineProps({
    isRealGameType: {
        type: Boolean,
        default: false
    },
    isBannerGame: {
        type: Boolean,
        default: false
    }
});
</script>
<template>
    <div
        v-if="isBannerGame && isRealGameType"
        class="banner-game-maitain-effect absolute w-full h-full rounded-2xl"
    >
        <img
            src="@/assets/images/play-now/maintain-repair-icon.png"
            alt=""
            :class="$attrs.class"
            class="z-10 w-[60px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
        />
    </div>
    <div
        v-else-if="!isBannerGame && !isRealGameType"
        class="absolute top-0 left-0 z-[1]"
    >
        <img
            src="@/assets/images/play-now/maintain.png"
            alt=""
            :class="$attrs.class"
        />
    </div>
</template>

<style scoped>
.banner-game-maitain-effect {
    background-color: rgba(0, 0, 0, 0.75);
}
</style>
