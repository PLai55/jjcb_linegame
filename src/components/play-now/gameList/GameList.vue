<script setup>
import { useGameList } from '@/composables/useGameList';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { computed, ref } from 'vue';
import ExperienceTag from '../other/GameList/ExperienceTag.vue';

const props = defineProps({
    gameList: {
        type: Array,
        required: true
    },
    filterList: {
        type: Array,
        default: () => []
    },
    isSearch: {
        type: Boolean,
        default: false
    }
});
const { experienceGame } = useGameList();

const visibleList = computed(() => {
    if (props.isSearch) {
        return !props.filterList.length
            ? props.gameList.slice(0, showCount.value)
            : props.filterList.slice(0, showCount.value);
    } else {
        return props.gameList.slice(0, showCount.value);
    }
});

const isMoreButtonShow = computed(() => {
    if (props.isSearch) {
        return props.filterList.length > showCount.value;
    } else {
        return props.gameList.length > showCount.value;
    }
});

const showCount = ref(15);
const showMore = () => {
    if (props.isSearch) {
        showCount.value = Math.min(
            showCount.value + 15,
            props.filterList.length
        );
    } else {
        showCount.value = Math.min(showCount.value + 15, props.gameList.length);
    }
};

const gameClick = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
};
</script>
<template>
    <ul
        class="py-2 grid gap-1"
        :class="[
            props.isSearch
                ? 'grid-cols-3 xs:grid-cols-4'
                : 'grid-cols-2 xs:grid-cols-3'
        ]"
    >
        <li
            v-for="(game, index) in visibleList"
            :key="`gameIndex__${index}`"
            class="w-24 mx-auto relative cursor-pointer"
            @click="gameClick"
        >
            <ExperienceTag v-if="game.type === experienceGame" />
            <img :src="game.image" class="game-frame w-full pb-2" alt="" />
            <span class="text-sm text-[#333333]">{{ game.name }}</span>
        </li>
    </ul>
    <div
        v-if="isMoreButtonShow"
        class="flex justify-center items-center gap-x-4"
    >
        <p>{{ showCount }}/{{ props.gameList.length }}</p>
        <img
            src="@/assets/images/play-now/show-more.png"
            alt=""
            class="cursor-pointer"
            @click="showMore"
        />
    </div>
</template>
<style scoped>
.game-frame {
    border-width: 12px;
    border-style: solid;
    border-image: url('@/assets/images/play-now/game-border.png') 20 round;
}
</style>
