<script setup>
import * as api from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Banner from '@/components/play-now/Banner';
import DuplicateLoginPopup from '@/components/play-now/popup/DuplicateLoginPopup.vue';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';

import BaseGameIcon from '@/components/play-now/other/GameList/BaseGameIcon.vue';
import ExperienceTag from '@/components/play-now/other/GameList/ExperienceTag.vue';
import HorizontalGameIcon from '@/components/play-now/other/GameList/HorizontalGameIcon.vue';
import Maintain from '@/components/play-now/other/GameList/Maintain.vue';
import VIPLock from '@/components/play-now/other/GameList/VIPLock.vue';
import { useGameList } from '@/composables/useGameList';
import GameList from '../gameList/GameList.vue';
import GameSideBar from '../gameList/GameSideBar.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const { open } = usePoup();
const { isCanPlay, myVIPLevel, goToGame, experienceGame } = useGameList();
const { officialProfile, isDuplicateLogin } = storeToRefs(useUserInfoStore());

const isLoading = ref(false);

/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);

const scrollParent = useTemplateRef('scrollParent');

const gameTypeList = computed(() => {
    const passportId = officialProfile.value.passportId;

    if (passportId === 0) {
        return constant.GameTypeList.filter(
            (game) => game.type !== constant.GameType.Real
        );
    }
    return constant.GameTypeList;
});

const currentGameList = computed(() => {
    const type = currentGame.value.type;
    // 預設全部遊戲
    if (type === constant.GameType.All) {
        return gameList.value;
    }

    // 體驗遊戲 || 電子遊戲
    if (type === experienceGame || type === constant.GameType.Electronic) {
        return gameList.value.filter((game) => game.type === type);
    }

    // // 電子遊戲
    // const electronicGame = constant.GameType.Electronic;
    // if (type === electronicGame) {
    //     return gameList.value.filter((game) => game.type === electronicGame);
    // }

    // 棋牌類 顯示棋牌+真人遊戲
    if (type === constant.GameType.Chess) {
        return gameList.value.filter((game) =>
            [constant.GameType.Chess, constant.GameType.Real].includes(
                game.type
            )
        );
    }

    return gameList.value.filter((game) => game.type === type);
});

const smallIconGameList = computed(() => {
    const type = currentGame.value.type;
    const list = currentGameList.value.slice(1);

    if (type === constant.GameType.Chess) {
        return list.filter((game) => !game.image_width);
    }

    if (type === constant.GameType.All) {
        return list;
    }
    return list.filter((game) => !game.image_width);
});

const scrollToTop = () => {
    if (scrollParent.value) {
        scrollParent.value.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};
defineExpose({ scrollToTop });

const getGameList = async () => {
    showLoading();
    try {
        const params = {
            type: currentGame.value.type, // 預設類別: 全部
            page: 1,
            size: 100
        };
        const result = await api.getGameList(params);

        const { data } = result.data;

        if (data.length) {
            const sortList = data.sort((a, b) => {
                // 先判斷自己VIP是否小於2， 小於2就以免費遊戲優先
                if (myVIPLevel.value < 2) {
                    if (a.is_free !== b.is_free) {
                        return b.is_free - a.is_free;
                    }
                    // 再以VIP要求等級排序
                    if (a.vip !== b.vip) {
                        return a.vip - b.vip;
                    }
                }

                // 再以後端設定的優先度排序
                if (a.sort !== b.sort) {
                    return b.sort - a.sort;
                }

                // 最後以ID排序 固定列表 避免位置變動
                return a.id.localeCompare(b.id);
            });
            gameList.value = sortList;
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

// 是否有首儲過
const getChargeStatus = async () => {
    try {
        const result = await first();
        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            officialProfile.value.isFirstCharge = data.status;
        }
    } catch (err) {
        console.error(err);
    }
};

// 監聽是否有重複登入
watch(
    () => isDuplicateLogin.value,
    (newValue) => {
        if (newValue) {
            open(DuplicateLoginPopup);
        }
    }
);

onMounted(() => {
    isLoading.value = true;
    nextTick(async () => {
        await getGameList();
        await getChargeStatus();

        if (officialProfile.value.isNewRegister) {
            open(NewbieGiftPopup);
        }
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
            <SearchBar />
            <div class="flex">
                <GameSideBar v-model="currentGame.type" />
                <div class="w-full">
                    <GameTopTab />
                    <GameList :gameList="smallIconGameList" />
                </div>
            </div>
            <ul
                class="mx-auto flex justify-around items-center px-1 py-2 my-2 sticky top-14 z-10 bg-gradient-lightGray shadow-custom-glow rounded-full gap-x-1"
            >
                <li
                    v-for="(game, index) in gameTypeList"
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
                class="grid grid-cols-3 justify-items-center gap-x-2 gap-y-4 mb-20"
            >
                <!-- 棋排類 頂部遊戲橫向 -->
                <HorizontalGameIcon
                    v-if="currentGame.type === constant.GameType.Chess"
                    :gameList="currentGameList"
                />
                <!-- 其他類別 -->
                <BaseGameIcon v-else :gameList="currentGameList" />
                <!-- 其他小圖片 -->
                <div v-for="game in smallIconGameList" :key="game.id">
                    <div
                        class="relative transition-all duration-500"
                        :class="[
                            game.state === constant.GameState.Enabled
                                ? 'cursor-pointer  hover:-translate-y-2'
                                : 'cursor-not-allowed'
                        ]"
                        @click="goToGame(game)"
                    >
                        <img
                            loading="eager"
                            :src="game.image"
                            alt=""
                            class="h-28 w-28 game-icon"
                        />
                        <ExperienceTag v-if="game.type === experienceGame" />
                        <Maintain
                            v-if="game.state === constant.GameState.Disabled"
                        />
                        <VIPLock
                            v-if="
                                !isCanPlay(game) &&
                                game.state === constant.GameState.Enabled
                            "
                            :vip="game.vip"
                        />
                    </div>
                </div>
            </div>
        </div>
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
