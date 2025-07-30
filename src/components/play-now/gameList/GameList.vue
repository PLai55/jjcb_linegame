<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import {
    computed,
    onBeforeMount,
    onMounted,
    reactive,
    ref,
    toRef,
    watchEffect
} from 'vue';
import ExperienceTag from '@/components/play-now/gameList/ExperienceTag.vue';
import Maintain from '@/components/play-now/gameList/Maintain.vue';
import { f } from 'vue-carousel-3d';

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

const myfavoriteList = ref([]);
const visibleGameList = ref([]);
const getFavoriteImageSrc = new URL(
    `@/assets/images/play-now/like-pressed.png`,
    import.meta.url
);
const getNormalImageSrc = new URL(
    `@/assets/images/play-now/like-normal.png`,
    import.meta.url
);

const toggleFavorit = (game) => {
    game.my_favorite = !game.my_favorite;
    myfavoriteList.value.push(game.id);
    // myfavoriteList.value = myfavoriteList.value.filter(
    //     (item) =>
    // );
    localStorage.setItem(
        'favoriteGameList',
        JSON.stringify(myfavoriteList.value)
    );
};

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

watchEffect(() => {
    visibleGameList.value = [...visibleList.value];
});
</script>
<template>
    <div v-if="visibleGameList.length">
        <ul
            class="py-2 grid gap-1"
            :class="[
                props.isSearch
                    ? 'grid-cols-3 xs:grid-cols-4'
                    : 'grid-cols-2 xs:grid-cols-3'
            ]"
        >
            <li
                v-for="(game, index) in visibleGameList"
                :key="`gameIndex__${index}`"
                class="max-w-24 mx-auto relative cursor-pointer"
                @click="gameClick(game)"
            >
                <ExperienceTag
                    v-if="game.type === constant.GameType.Experience"
                />
                <Maintain v-if="game.state === constant.GameState.Disabled" />
                <div class="relative">
                    <button
                        class="absolute right-2 top-2 z-1"
                        @click.stop="toggleFavorit(game)"
                        style="z-index: 2"
                    >
                        <img
                            :src="
                                game.my_favorite
                                    ? getFavoriteImageSrc
                                    : getNormalImageSrc
                            "
                            alt="收藏按鈕"
                        />
                    </button>

                    <div
                        class="game-frame bg-cover bg-center w-full h-full absolute top-0 left-0 z-0"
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
