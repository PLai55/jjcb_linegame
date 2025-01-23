<script setup>
import { ref, onMounted, nextTick, computed, watch } from 'vue';
import { Lock } from 'lucide-vue-next';
import DuplicateLoginPopup from '@/components/popup/DuplicateLoginPopup.vue';
import Banner from '../components/Banner';
import Loading from '@/components/feedback/Loading.vue';
import NewbieGfitPopup from '@/components/popup/NewbieGfitPopup.vue';
import router from '@/router';
import { useLoading } from '@/vue-hooks/useLoading';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import * as api from '@/api/v1/game/game';
import constant from '@/utils/constant';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');
const experienceGame = constant.GameType.Experience;
const newGameImages = [
    {
        image: new URL(
            '@/assets/images/play-now/game/zeus.webp',
            import.meta.url
        )
    },
    {
        image: new URL(
            '@/assets/images/play-now/game/mahjong.webp',
            import.meta.url
        )
    }
];

const { officialProfile, isDuplicateLogin } = storeToRefs(useUserInfoStore());

const isLoading = ref(false);
const isNewbiePopup = ref(false);
const isDuplicateLoginPopup = ref(false);

/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);

const myVIPLevel = computed(() => {
    const { getVIPLevel } = useUserInfoStore();
    return getVIPLevel();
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

    console.log(gameList.value);

    return gameList.value.filter(
        (game) => game.type === currentGame.value.type
    );
});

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
            const sortList = data.sort((a, b) => a.vip - b.vip);
            gameList.value = sortList;
        }
    } catch (err) {
        console.error(err);
    } finally {
        isLoading.value = false;
    }
};

const goToGame = (game) => {
    if (game.vip > myVIPLevel.value) {
        alert(
            `此遊戲VIP等級為${game.vip}，您的VIP等級為${myVIPLevel.value}\n請提升VIP等級`
        );
        return;
    }
    router.push({
        name: 'game-iframe',
        query: { id: game.id }
    });
};

const isCanPlay = (game) => {
    return myVIPLevel.value >= game.vip;
};

// 是否有重複登入
watch(
    () => isDuplicateLogin.value,
    (newValue) => {
        console.log('isDuplicateLogin', newValue);
        if (newValue) {
            isDuplicateLoginPopup.value = true;
        }
    }
);

onMounted(() => {
    isLoading.value = true;
    nextTick(async () => {
        await getGameList();

        if (officialProfile.value.isNewRegister) {
            isNewbiePopup.value = true;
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
                class="mx-auto flex justify-around items-center px-1 py-2 my-2 sticky top-0 z-10 bg-gradient-lightGray shadow-custom-glow rounded-full gap-x-1"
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
                <template
                    v-if="currentGame.type === constant.GameType.Electronic"
                >
                    <div
                        v-for="(newGame, index) in newGameImages"
                        :key="`newGame__${index}`"
                    >
                        <img
                            :src="newGame.image"
                            alt=""
                            class="h-28 w-28 cursor-pointer drop-shadow-xl"
                        />
                    </div>
                </template>
            </div>
        </div>
        <Loading v-if="isLoading" />
        <NewbieGfitPopup v-model="isNewbiePopup" />
        <DuplicateLoginPopup v-model="isDuplicateLoginPopup" />
        <!-- <div class="game-content pb-[150px] px-[16px]">
            <component
                :is="ActiveGameComponent"
                class="pt-[8px]"
                :typeID="currComponentID"
                @componentLoaded="setChildLoaded('activeGameComponent')"
                @gameLoading="(value) => $emit('gameLoading', value)"
            />
        </div> -->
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
