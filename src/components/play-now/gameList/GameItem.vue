<script setup>
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';

const props = defineProps({
    gameInfo: {
        type: Object,
        required: true
    }
});

const gameClick = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
};
</script>
<template>
    <li class="relative cursor-pointer" @click="gameClick">
        <!-- <img
            v-if="isFav"
            src="@/assets/images/play-now/like-pressed.png"
            alt=""
            class="z-10 cursor-pointer absolute top-2 right-1"
            @click="isFav = !isFav"
        />
        <img
            v-else
            src="@/assets/images/play-now/like-normal.png"
            alt=""
            class="z-10 cursor-pointer absolute top-2 right-1"
            @click="isFav = !isFav"
        /> -->
        <div class="game-frame w-24">
            <img :src="gameInfo.image" class="w-full pb-2" alt="" />
        </div>
        <span class="text-sm text-[#333333]">{{ gameInfo.name }}</span>
    </li>
</template>
<style scoped>
.game-frame {
    border-width: 12px;
    border-style: solid;
    border-image: url('@/assets/images/play-now/game-border.png') 20 round;
}
</style>
