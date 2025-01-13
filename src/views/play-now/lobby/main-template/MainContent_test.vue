<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    nextTick,
    reactive,
    computed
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
import constant from '@/utils/constant';
import { getUserDevice } from '@/utils/common';

// 懸浮球: 先暫時關閉
// import GoChatBubble from '@/components/data-entry/bubbles/GoChatBubble';
// import GoShortcutBubble from '@/components/data-entry/bubbles/GoShortcutBubble';
// import LineShareBubble from '@/components/data-entry/bubbles/LineShareBubble';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const userDevice = computed(() => getUserDevice());

/** 取得遊戲列表 */
const gameList = ref([]);
const getGameList = async () => {
    try {
        const result = await api.getGameList();

        const { data } = result.data;

        if (data.length) {
            gameList.value = data;
        }
    } catch (err) {
        console.error(err);
    }
};

/** 選擇遊戲 */
const activeGame = reactive({
    id: '',
    url: ''
});
const getGameEnterance = async (gameId) => {
    try {
        const params = {
            id: gameId,
            gameType: userDevice.value,
            locale: 'zh-tw'
        };
        const result = await api.getGameTicket(params);

        const { url } = result.data.data;

        if (url) {
            await api.enterGame();
            activeGame.id = gameId;
            activeGame.url = url;
        }
    } catch (err) {
        console.error(err);
    }
};

// step 1. 通知後端離開遊戲
// step 2. 離開後將遊戲幣轉回平台
const leaveGame = async () => {
    try {
        const params = {
            id: activeGame.id,
            gameType: userDevice.value,
            locale: 'zh-tw'
        };

        await api.leaveGame(params);
        await api.exchangeCoin();

        resetActiveGame();
    } catch (err) {
        console.error(err);
    }
};

const resetActiveGame = () => {
    activeGame.id = '';
    activeGame.url = '';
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

onMounted(async () => {
    await getGameList();
    nextTick(() => {
        emit('componentLoaded');
    });
});
</script>

<template>
    <div
        class="main-scroll-area w-full h-full overflow-y-scroll scroll-smooth"
        ref="scrollParent"
    >
        <Banner
            v-if="!activeGame.url"
            @componentLoaded="setChildLoaded('banner')"
        />
        <!-- <GameTabs
            @update:activeTab="updateActiveTab"
            @componentLoaded="setChildLoaded('gameTabs')"
        /> -->
        <ul v-if="!activeGame.url" class="flex w-full overflow-x-auto">
            <li v-for="game in gameList" :key="game.id" class="w-full">
                <img
                    :src="game.image"
                    alt=""
                    class="h-20 min-w-20 cursor-pointer"
                    @click="getGameEnterance(game.id)"
                />
            </li>
        </ul>

        <div
            class="flex relatieve justify-center items-center h-full overscroll-none"
        >
            <div
                v-if="activeGame.id"
                class="w-full absolute top-14 backdrop-blur bg-white/30 flex p-2"
            >
                <button
                    type="button"
                    class="bg-white rounded-xl px-2"
                    @click="leaveGame"
                >
                    回到大廳
                </button>
            </div>
            <iframe
                :src="activeGame.url"
                height="100%"
                width="100%"
                frameborder="0"
                class="pt-14"
            ></iframe>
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
