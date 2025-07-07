<script setup>
import { computed, ref, watch } from 'vue';
import GameItem from './GameItem.vue';

const props = defineProps({
    gameList: {
        type: Array,
        required: true
    }
});

const visibleList = computed(() => props.gameList.slice(0, showCount.value));

const showCount = ref(15);
const showMore = () => {
    showCount.value = Math.min(showCount.value + 15, props.gameList.length);
};

watch(
    () => props.gameList.length,
    (newValue) => {
        if (newValue < 15) {
            showCount.value = newValue;
        } else {
            showCount.value = 15;
        }
    }
);
</script>
<template>
    <ul class="py-2 flex flex-wrap justify-center gap-x-2">
        <GameItem
            v-for="(game, index) in visibleList"
            :key="`gameIndex__${index}`"
            :game-info="game"
        />
    </ul>
    <div class="flex justify-center items-center gap-x-4">
        <p>{{ showCount }}/{{ props.gameList.length }}</p>
        <img
            src="@/assets/images/play-now/show-more.png"
            alt=""
            class="cursor-pointer"
            @click="showMore"
        />
    </div>
    <hr class="my-2" />
</template>
