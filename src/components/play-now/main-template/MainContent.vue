<script setup>
import * as api from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Banner from '@/components/play-now/Banner';
import DuplicateLoginPopup from '@/components/play-now/popup/DuplicateLoginPopup.vue';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { Lock } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { showReminder } from '../popup/popupService';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');
const experienceGame = constant.GameType.Experience;

const { open } = usePoup();
const { officialProfile, isDuplicateLogin } = storeToRefs(useUserInfoStore());

const isLoading = ref(false);

/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);

const myVIPLevel = computed(() => {
    const { getVIPLevel } = useUserInfoStore();
    return getVIPLevel();
});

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
    if (currentGame.value.type === constant.GameType.All) {
        return gameList.value;
    }

    if (currentGame.value.type === experienceGame) {
        return gameList.value.filter((game) => game.type === experienceGame);
    }

    const electronicGame = constant.GameType.Electronic;
    if (currentGame.value.type === electronicGame) {
        return gameList.value.filter((game) => game.type === electronicGame);
    }

    const ChessGame = constant.GameType.Chess;
    /** 棋牌類 顯示棋牌+真人遊戲 */
    if (currentGame.value.type === ChessGame) {
        return gameList.value.filter(
            (game) =>
                game.type === ChessGame || game.type === constant.GameType.Real
        );
    }

    return gameList.value.filter(
        (game) => game.type === currentGame.value.type
    );
});

const getGameList = async () => {
    try {
        showLoading();
        const params = {
            type: currentGame.value.type, // 預設類別: 全部
            page: 1,
            size: 100
        };
        const result = await api.getGameList(params);

        const { data } = result.data;

        if (data.length) {
            const sortList = data.sort((a, b) => {
                if (myVIPLevel.value < 2) {
                    if (a.is_free !== b.is_free) {
                        return b.is_free - a.is_free;
                    }

                    if (a.vip !== b.vip) {
                        return a.vip - b.vip;
                    }
                }

                if (a.sort !== b.sort) {
                    return b.sort - a.sort;
                }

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

const goToGame = async (game) => {
    // 維護中
    if (game.state === constant.GameState.Disabled) {
        await showReminder('遊戲維護中，請稍後再試');
        return;
    }
    // VIP等級不足
    if (game.vip > myVIPLevel.value) {
        await showReminder(
            `此遊戲VIP等級為${game.vip}，您的VIP等級為${myVIPLevel.value}\n請提升VIP等級`
        );
        return;
    }
    router.push({
        name: 'game-iframe',
        query: { id: game.id, screen: game.screen }
    });
};

const isCanPlay = (game) => {
    return myVIPLevel.value >= game.vip;
};

const getChargeStatus = async () => {
    try {
        const result = await first();

        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            officialProfile.value.isFirstCharge = data.status;
        }
    } catch (err) {
        console.log(err);
    }
};

// 是否有重複登入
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
                <div
                    :class="[
                        currentGame.type === constant.GameType.Chess
                            ? 'col-span-3 row-span-2'
                            : 'col-span-2 row-span-2'
                    ]"
                >
                    <div
                        class="relative hover:-translate-y-2 transition-all duration-500"
                        :class="[
                            currentGameList[0].state ===
                            constant.GameState.Enabled
                                ? 'cursor-pointer'
                                : 'cursor-not-allowed'
                        ]"
                        @click="goToGame(currentGameList[0])"
                    >
                        <!-- 橫向圖片 -->
                        <img
                            v-if="currentGame.type === constant.GameType.Chess"
                            :src="currentGameList[0].image_width"
                            alt=""
                            class="rounded-3xl"
                        />
                        <!-- 大圖片 -->
                        <img
                            v-else
                            :src="currentGameList[0].image"
                            alt=""
                            class="w-60 h-60 game-icon rounded-3xl"
                        />
                        <div
                            v-if="currentGameList[0].type === experienceGame"
                            class="absolute top-0 left-0"
                        >
                            <img
                                class="rounded-t-3xl"
                                src="@/assets/images/play-now/experience.webp"
                                alt=""
                            />
                        </div>
                        <!-- 維護中 -->
                        <div
                            v-if="
                                currentGameList[0].state ===
                                constant.GameState.Disabled
                            "
                            class="absolute top-0 left-0 bg-gray-400/70 rounded-3xl"
                        >
                            <img
                                v-if="
                                    currentGame.type === constant.GameType.Chess
                                "
                                src="@/assets/images/play-now/maintain_horizon.webp"
                                alt=""
                                class="h-fit"
                            />
                            <img
                                v-else
                                src="@/assets/images/play-now/maintain.png"
                                alt=""
                                class="w-60 h-60"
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
                        <!-- 體驗標籤 -->
                        <div
                            v-if="game.type === experienceGame"
                            class="absolute top-0 left-0"
                        >
                            <img
                                class="rounded-t-3xl"
                                src="@/assets/images/play-now/experience.webp"
                                alt=""
                            />
                        </div>
                        <!-- 維護中 -->
                        <div
                            v-if="game.state === constant.GameState.Disabled"
                            class="absolute top-0 left-0 bg-gray-400/70 rounded-3xl"
                        >
                            <img
                                src="@/assets/images/play-now/maintain.png"
                                alt=""
                                class="h-28 w-28"
                            />
                        </div>
                        <!-- VIP限制 -->
                        <div
                            v-if="
                                !isCanPlay(game) &&
                                game.state === constant.GameState.Enabled
                            "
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
