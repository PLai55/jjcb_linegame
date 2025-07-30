<script setup>
import { useGameManagement } from '@/composables/useGameManagement';
import constant from '@/utils/constant';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { computed, onMounted, ref, watchEffect, watch } from 'vue';
import ExperienceTag from '@/components/play-now/gameList/ExperienceTag.vue';
import Maintain from '@/components/play-now/gameList/Maintain.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import likePressed from '@/assets/images/play-now/like-pressed.png';
import likeNormal from '@/assets/images/play-now/like-normal.png';

const { showReminder } = useReminderPopup();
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
    },
    activeGameType: {
        type: Number
    }
});

const { goToGame } = useGameManagement();

const myfavoriteList = ref([]);
const visibleGameList = ref([]);
const emit = defineEmits(['update-favorite-count']);

// 收藏遊戲最多數量
const maxFavoriteCount = 30;
const reminderMsg = `收藏遊戲已達上限30個\n請刪除後再進行新的收藏`;

const toggleFavorit = (game) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    game.my_favorite = !game.my_favorite;

    if (game.my_favorite) {
        // 加入收藏
        myfavoriteList.value.unshift(game); // 最新的放前面
    } else {
        // 取消收藏：從列表移除
        myfavoriteList.value = myfavoriteList.value.filter(
            (item) => item.id !== game.id
        );
    }
    // 同步儲存
    localStorage.setItem(
        'favoriteGameList',
        JSON.stringify(myfavoriteList.value)
    );
};

const addFavoritList = (game) => {
    const isAlreadyFavorited = game.my_favorite === true;
    const currentCount = myfavoriteList.value.length;

    if (!isAlreadyFavorited && currentCount >= maxFavoriteCount) {
        // 想新增，但已超過最大數，阻止
        showReminder(reminderMsg);
        return;
    }

    toggleFavorit(game); // 正常切換
};

const visibleList = computed(() => {
    // 判斷是否為收藏
    if (props.gameList.length === 0 && myfavoriteList.value.length !== 0) {
        return myfavoriteList.value.slice(0, showCount.value);
    }
    if (props.filterList.length !== 0) {
        return props.filterList.slice(0, showCount.value);
    } else {
        return props.gameList.slice(0, showCount.value);
    }
});

const totalLength = computed(() => {
    if (props.filterList.length !== 0) {
        return props.filterList.length;
    } else if (props.gameList.length !== 0) {
        return props.gameList.length;
    } else {
        return false;
    }
});

const isMoreButtonShow = computed(() => {
    if (props.filterList.length !== 0) {
        return props.filterList.length > showCount.value;
    } else if (props.gameList.length !== 0) {
        return props.gameList.length > showCount.value;
    } else {
        return myfavoriteList.value.length > showCount.value;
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
    } else if (props.gameList.length !== 0) {
        showCount.value = Math.min(
            showCount.value + count.value,
            props.gameList.length
        );
    } else {
        showCount.value = Math.min(
            showCount.value + count.value,
            myfavoriteList.value.length
        );
    }
};

// 讀取loadStorage資料，並回傳一個由加入收藏的遊戲id所組成的array
const loadFavoriteList = () => {
    let saved = JSON.parse(localStorage.getItem('favoriteGameList')) || [];
    console.log(props.activeGameType);
    if (props.activeGameType > 2) {
        saved = saved.filter((favoriteItme) => {
            return favoriteItme.type === props.activeGameType;
        });
    }
    console.log(saved);
    myfavoriteList.value = saved;
    return new Set(saved.map((game) => game.id));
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

// 在tab切換之間去監測收藏遊戲數量變化，記錄並顯示已加入收藏的遊戲
watch(
    () => props.gameList,
    (newList) => {
        let saved = JSON.parse(localStorage.getItem('favoriteGameList')) || [];
        const favoriteIds = new Set(saved.map((game) => game.id));
        newList.forEach((game) => {
            game.my_favorite = favoriteIds.has(game.id);
        });

        visibleGameList.value = [...visibleList.value]; // 重新更新畫面
    },
    { immediate: true, deep: true }
);

watch(
    () => myfavoriteList.value.length,
    (newCount) => {
        emit('update-favorite-count', newCount);
    },
    { immediate: true }
);

onMounted(() => {
    const favoriteIds = loadFavoriteList();
    props.gameList.forEach((game) => {
        game.my_favorite = favoriteIds.has(game.id);
    });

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
                        @click.stop="addFavoritList(game)"
                        style="z-index: 2"
                    >
                        <img
                            :src="game.my_favorite ? likePressed : likeNormal"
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
            <p>
                {{ showCount }}/{{
                    totalLength ? totalLength : myfavoriteList.length
                }}
            </p>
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
