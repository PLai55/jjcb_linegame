<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { computed, ref } from 'vue';
import ExperienceTag from '../other/GameList/ExperienceTag.vue';
import Maintain from '../other/GameList/Maintain.vue';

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
const { goToGame } = useGameManagement();

const visibleList = computed(() => {
    if (props.filterList.length !== 0) {
        return props.filterList.slice(0, showCount.value);
    } else {
        return props.gameList.slice(0, showCount.value);
    }
});

const totalLength = computed(() =>
    props.filterList.length !== 0
        ? props.filterList.length
        : props.gameList.length
);

const isMoreButtonShow = computed(() => {
    if (props.filterList.length !== 0) {
        return props.filterList.length > showCount.value;
    } else {
        return props.gameList.length > showCount.value;
    }
});

const count = computed(() => (props.isSearch ? 16 : 15));

const showCount = ref(props.isSearch ? 16 : 15);
const showMore = () => {
    if (props.filterList.length !== 0) {
        showCount.value = Math.min(
            showCount.value + count.value,
            props.filterList.length
        );
    } else {
        showCount.value = Math.min(
            showCount.value + count.value,
            props.gameList.length
        );
    }
};

const gameClick = async (game) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    await goToGame(game);
};
</script>
<template>
    <div v-if="visibleList.length">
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
                class="max-w-24 mx-auto relative cursor-pointer"
                @click="gameClick(game)"
            >
                <ExperienceTag
                    v-if="game.type === constant.GameType.Experience"
                />
                <Maintain v-if="game.state === constant.GameState.Disabled" />
                <div class="relative">
                    <div
                        class="game-frame bg-cover bg-center w-full h-full absolute top-0 left-0"
                    ></div>

                    <img :src="game.image" class="p-0.5" alt="" />
                </div>
                <span class="text-sm text-[#333333]">{{ game.name }}</span>
            </li>
        </ul>
        <div
            v-if="isMoreButtonShow"
            class="flex justify-center items-center gap-x-4"
        >
            <p>{{ showCount }}/{{ totalLength }}</p>
            <img
                src="@/assets/images/play-now/show-more.png"
                alt=""
                class="cursor-pointer"
                @click="showMore"
            />
        </div>
    </div>
    <div v-else class="flex flex-col items-center gap-y-2 py-2">
        <img
            class="w-20 mx-auto"
            src="@/assets/images/play-now/game.png"
            alt=""
        />
        <span class="text-gray-450">無遊戲紀錄</span>
    </div>
</template>
<style scoped>
.game-frame {
    background-image: url('@/assets/images/play-now/game-border.png');
}
</style>
