<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import IconFavorite from '@/assets/images/play-now/icon-favorite.png';
import IconFavoriteSelected from '@/assets/images/play-now/icon-favorite-selected.png';

const props = defineProps({
    size: {
        type: Number,
        default: 24
    },
    isFavorite: {
        type: Boolean,
        default: false
    }
});

const isFavorite = ref(props.isFavorite);

const btnSize = computed(() => ({
    width: `${props.size}px`,
    height: `${props.size}px`
}));

const favoriteIcon = computed(() =>
    isFavorite.value ? IconFavoriteSelected : IconFavorite
);
const toggleFavorite = () => {
    isFavorite.value = !isFavorite.value;
};

onMounted(() => {
    isFavorite.value = props.isFavorite;
});
</script>

<template>
    <button
        class="favorite top-0 right-[-8px] rounded-full absolute bg-center bg-cover z-20"
        @click="toggleFavorite"
        :style="{ ...btnSize, backgroundImage: `url(${favoriteIcon})` }"
    ></button>
</template>
