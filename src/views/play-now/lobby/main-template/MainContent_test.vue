<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    nextTick,
    reactive,
    computed,
    watch,
    useTemplateRef
} from 'vue';
import Banner from '../components/Banner';
import GameTabs from '../components/games/GameTabs';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import {
    isSystemError,
    currentTitle,
    currentContent
} from '@/vue-hooks/useSystemAlert';
import { useLoading } from '@/vue-hooks/useLoading';
import * as api from '@/api/v1/game/game';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import router from '@/router';

// 懸浮球: 先暫時關閉
// import GoChatBubble from '@/components/data-entry/bubbles/GoChatBubble';
// import GoShortcutBubble from '@/components/data-entry/bubbles/GoShortcutBubble';
// import LineShareBubble from '@/components/data-entry/bubbles/LineShareBubble';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const uStore = useUserInfoStore();

/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);

const getGameList = async () => {
    try {
        const params = {
            type: currentGame.value.type, // 預設類別: 全部
            page: 1,
            size: 100
        };
        const result = await api.getGameList(params);

        const { data } = result.data;

        if (data.length) {
            gameList.value = data;
        }
    } catch (err) {
        console.error(err);
    }
};

// const components = {
//     AllGames: defineAsyncComponent(() => import('../game-views/AllGames.vue')),
//     FavoriteGames: defineAsyncComponent(
//         () => import('../game-views/FavoriteGames.vue')
//     ),
//     SingleTypeGames: defineAsyncComponent(
//         () => import('../game-views/SingleTypeGames.vue')
//     ),
//     SearchGames: defineAsyncComponent(
//         () => import('../game-views/SearchGames.vue')
//     )
// };

// 預設顯示全部遊戲
// const ActiveGameComponent = shallowRef(components['AllGames']);

// const currComponentID = ref(null);
// 顯示不同遊戲分類的版型
// const updateActiveTab = (componentName, componentID) => {
//     // console.log('顯示不同遊戲分類的版型', componentName, componentID);
//     ActiveGameComponent.value = components[componentName];
//     currComponentID.value = componentID;
// };

watch(
    () => currentGame.value,
    async () => {
        await getGameList();
    }
);

onMounted(() => {
    nextTick(async () => {
        emit('componentLoaded');
        await getGameList();
    });
});
</script>

<template>
    <div
        class="main-scroll-area w-full h-full overflow-y-scroll scroll-smooth"
        ref="scrollParent"
    >
        <Banner @componentLoaded="setChildLoaded('banner')" />
        <!-- <GameTabs
            @update:activeTab="updateActiveTab"
            @componentLoaded="setChildLoaded('gameTabs')"
        /> -->
        <div>
            <ul
                class="w-11/12 mx-auto flex justify-around items-center px-1 py-2 my-3 sticky top-14 z-10 bg-white rounded-full gap-x-3 drop-shadow-2xl"
            >
                <li
                    v-for="game in constant.GameTypeList"
                    :key="game.type"
                    class="font-semibold px-2 py-1 text-coffee text-sm cursor-pointer w-fit"
                    :class="{
                        'bg-gradient-blue text-white rounded-3xl shadow-2xl text-shadow-sm':
                            game.type == currentGame.type
                    }"
                    @click="currentGame = game"
                >
                    {{ game.label }}
                </li>
            </ul>
            <div
                v-if="gameList.length"
                class="grid grid-cols-3 justify-items-center gap-x-2 gap-y-4 px-4 mb-20"
            >
                <!-- 特大圖片 -->
                <div class="col-span-2 row-span-2">
                    <RouterLink
                        :to="{
                            path: '/game-iframe',
                            query: { id: gameList[0].id }
                        }"
                    >
                        <img
                            :src="gameList[0].image"
                            alt=""
                            class="w-60 h-60 cursor-pointer hover:drop-shadow-lg"
                        />
                    </RouterLink>
                </div>

                <!-- 其他小圖片 -->
                <div v-for="game in gameList.slice(1)" :key="game.id">
                    <RouterLink
                        :to="{
                            path: '/game-iframe',
                            query: { id: game.id }
                        }"
                    >
                        <img
                            :src="game.image"
                            alt=""
                            loading="lazy"
                            class="h-28 w-28 cursor-pointer hover:drop-shadow-lg"
                        />
                    </RouterLink>
                </div>
            </div>
        </div>

        <!-- <div class="game-content pb-[150px] px-[16px]">
            <component
                :is="ActiveGameComponent"
                class="pt-[8px]"
                :typeID="currComponentID"
                @componentLoaded="setChildLoaded('activeGameComponent')"
                @gameLoading="(value) => $emit('gameLoading', value)"
            />
        </div> -->

        <!-- <GoChatBubble /> -->
        <!-- <GoShortcutBubble /> -->
        <!-- <LineShareBubble /> -->

        <PopupBoxMidair
            :isOpen="isSystemError"
            :titleComponent="currentTitle"
            :contentComponent="currentContent"
            @close="isSystemError = false"
            :withCloseUI="true"
        />
    </div>
</template>

<style scoped>
.main-scroll-area {
    overflow-y: auto;
    scrollbar-width: none; /* Firefox */
    -webkit-overflow-scrolling: touch; /* iOS 滾動優化 */
}

/* iOS/Safari 隱藏 scrollbar */
.main-scroll-area::-webkit-scrollbar {
    display: none;
}
</style>
