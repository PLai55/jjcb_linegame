<script setup>
import { useGameList } from '@/composables/useGameList';
import constant from '@/utils/constant';
import ExperienceTag from './ExperienceTag.vue';
import Maintain from './Maintain.vue';
import VIPLock from './VIPLock.vue';

const props = defineProps({
    gameList: {
        type: Array,
        required: true
    }
});

const { isCanPlay, goToGame, experienceGame } = useGameList();
</script>
<template>
    <div class="col-span-2 row-span-2">
        <div
            class="relative transition-all duration-500"
            :class="[
                gameList[0].state === constant.GameState.Enabled
                    ? 'cursor-pointer hover:-translate-y-2'
                    : 'cursor-not-allowed'
            ]"
            @click="goToGame(gameList[0])"
        >
            <img :src="gameList[0].image" alt="" class="rounded-3xl" />
            <!-- 體驗 -->
            <ExperienceTag v-if="gameList[0].type === experienceGame" />
            <!-- 維護中 -->
            <Maintain
                v-if="gameList[0].state === constant.GameState.Disabled"
                class="w-full"
            />
            <!-- VIP鎖定 -->
            <VIPLock
                v-if="
                    !isCanPlay(gameList[0]) &&
                    gameList[0].state === constant.GameState.Enabled
                "
                :vip="gameList[0].vip"
            />
        </div>
    </div>
</template>
