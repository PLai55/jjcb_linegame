<script setup>
import { ref, onMounted, nextTick, watch, computed } from 'vue';
import Banner from '../components/Banner';
import GameTabs from '../components/games/GameTabs';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';

import PopupBoxMidairNew from '@/components/feedback/PopupBoxMidair_new';

import { Lock } from 'lucide-vue-next';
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
const isOpen = ref(false);

// 懸浮球: 先暫時關閉
// import GoChatBubble from '@/components/data-entry/bubbles/GoChatBubble';
// import GoShortcutBubble from '@/components/data-entry/bubbles/GoShortcutBubble';
// import LineShareBubble from '@/components/data-entry/bubbles/LineShareBubble';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const experienceGame = 2;
/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);

const currentGameList = computed(() => {
    if (currentGame.value.type === 0) {
        return gameList.value;
    }
    return gameList.value.filter(
        (game) => game.type === currentGame.value.type
    );
});

const getGameList = async () => {
    try {
        emit('gameLoading', true);
        const params = {
            type: currentGame.value.type, // 預設類別: 全部
            page: 1,
            size: 100
        };
        const result = await api.getGameList(params);

        const { data } = result.data;

        if (data.length) {
            const sortList = data.sort((a, b) => a.vip - b.vip);
            gameList.value = sortList;
        }
    } catch (err) {
        console.error(err);
    } finally {
        emit('gameLoading', false);
    }
};

const goToGame = (game) => {
    const { getVIPLevel } = useUserInfoStore();
    const myVIPLevel = getVIPLevel();

    if (game.vip > myVIPLevel) {
        alert(
            `此遊戲VIP等級為${game.vip}，您的VIP等級為${myVIPLevel}\n請提升VIP等級`
        );
        return;
    }
    router.push({
        name: 'game-iframe',
        query: { id: game.id }
    });
};

const isCanPlay = (game) => {
    const { getVIPLevel } = useUserInfoStore();
    const myVIPLevel = getVIPLevel();

    return myVIPLevel >= game.vip;
};

onMounted(() => {
    nextTick(async () => {
        emit('componentLoaded');
        // await getGameList();
    });
});
</script>

<template>
    <div
        class="main-scroll-area w-full h-full overflow-y-scroll scroll-smooth"
        ref="scrollParent"
    >
        <Banner @componentLoaded="setChildLoaded('banner')" />
        <div class="px-2">
            <ul
                class="mx-auto flex justify-around items-center px-1 py-2 my-3 sticky top-0 z-10 bg-gradient-lightGray shadow-custom-glow rounded-full gap-x-1"
            >
                <li
                    v-for="(game, index) in constant.GameTypeList"
                    :key="`game__${index}`"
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
                class="grid grid-cols-3 justify-items-center gap-x-2 gap-y-4 px-2 mb-20"
            >
                <!-- 特大圖片 -->
                <div class="col-span-2 row-span-2">
                    <div class="relative" @click="goToGame(currentGameList[0])">
                        <button type="button">
                            <img
                                :src="currentGameList[0].image"
                                alt=""
                                loading="eager"
                                class="w-60 h-60 cursor-pointer drop-shadow-xl"
                            />
                        </button>
                        <div
                            v-if="currentGameList[0].type === experienceGame"
                            class="absolute top-0 left-0"
                        >
                            <img
                                src="@/assets/images/play-now/experience.png"
                                alt=""
                            />
                        </div>
                        <div
                            v-if="!isCanPlay(currentGameList[0])"
                            class="absolute right-2 bottom-0 flex items-center px-2 rounded-md bg-gradient-yellow"
                        >
                            <Lock class="w-3 h-3 mr-0.5" />
                            <span class="text-xs font-bold">
                                VIP{{ currentGameList[0].vip }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- 其他小圖片 -->
                <div v-for="game in currentGameList.slice(1)" :key="game.id">
                    <div class="relative" @click="goToGame(game)">
                        <button type="button">
                            <img
                                loading="eager"
                                :src="game.image"
                                alt=""
                                class="h-28 w-28 cursor-pointer drop-shadow-xl"
                            />
                        </button>
                        <div
                            v-if="game.type === experienceGame"
                            class="absolute top-0 left-0"
                        >
                            <img
                                src="@/assets/images/play-now/experience.png"
                                alt=""
                            />
                        </div>
                        <div
                            v-if="!isCanPlay(game)"
                            class="absolute right-2 bottom-0 flex items-center px-2 rounded-md bg-gradient-yellow"
                        >
                            <Lock class="w-3 h-3 mr-0.5" />
                            <span class="text-xs font-bold">
                                VIP{{ game.vip }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <button @click="isOpen = !isOpen">test</button>
        <PopupBoxMidairNew v-model="isOpen" :withCloseUI="true" />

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
            :isOpen="true"
            :titleComponent="'test'"
            :contentComponent="currentContent"
            @close="isSystemError = false"
            :withCloseUI="true"
        />
    </div>
</template>

<style scoped>
.main-scroll-area {
    overflow-y: auto;
    scrollbar-width: none;
    /* Firefox */
    -webkit-overflow-scrolling: touch;
    /* iOS 滾動優化 */
}

/* iOS/Safari 隱藏 scrollbar */
.main-scroll-area::-webkit-scrollbar {
    display: none;
}
</style>
