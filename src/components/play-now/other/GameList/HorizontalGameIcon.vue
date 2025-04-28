<script setup>
import { useGameList } from '@/composables/useGameList';
import constant from '@/utils/constant';

import { computed } from 'vue';
import ExperienceTag from './ExperienceTag.vue';
import MaintainHorizon from './MaintainHorizon.vue';
import VIPLock from './VIPLock.vue';

const props = defineProps({
    gameList: {
        atype: Array,
        required: true
    }
});

const { isCanPlay, experienceGame, goToGame } = useGameList();

const topGames = computed(() =>
    props.gameList.filter((game) => game.image_width)
);
</script>

<template>
    <div v-for="game in topGames" :key="game.id" class="col-span-3 row-span-2">
        <div
            class="relative transition-all duration-500"
            :class="[
                game.state === constant.GameState.Enabled
                    ? 'cursor-pointer  hover:-translate-y-2'
                    : 'cursor-not-allowed'
            ]"
            @click="goToGame(game)"
        >
            <img :src="game.image_width" alt="" class="rounded-3xl" />
            <!-- 體驗 -->
            <ExperienceTag v-if="game.type === experienceGame" />
            <!-- 維護中 -->
            <MaintainHorizon
                v-if="game.state === constant.GameState.Disabled"
            />
            <!-- VIP鎖定 -->
            <VIPLock
                v-if="
                    !isCanPlay(game) &&
                    game.state === constant.GameState.Enabled
                "
                :vip="game.vip"
            />
        </div>
    </div>
</template>
