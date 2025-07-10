<script setup>
import * as api from '@/api/game';
import { first } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Banner from '@/components/play-now/Banner';
import NewbieGiftPopup from '@/components/play-now/popup/NewbieGiftPopup.vue';
import { useLoading } from '@/composables/useLoading';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';

import { useGameList } from '@/composables/useGameList';
import { subMenuList } from '@/utils/gameList';
import BannerGameList from '../gameList/BannerGameList.vue';
import GameList from '../gameList/GameList.vue';
import GameSideBar from '../gameList/GameSideBar.vue';
import GameTopTab from '../gameList/GameTopTab.vue';
import SearchBar from '../gameList/SearchBar.vue';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');

const { open } = usePoup();
const { isCanPlay, myVIPLevel, goToGame, experienceGame } = useGameList();
const { officialProfile } = storeToRefs(useUserInfoStore());

const scrollParent = useTemplateRef('scrollParent');
const bannerMenusRefs = useTemplateRef('bannerMenusRefs');

const isLoading = ref(false);

/** 取得遊戲列表 */
const currentGame = ref(constant.GameTypeList[0]);
const gameList = ref([]);
const gameName = ref('');

const filterGameList = ref([]);

const isSearch = ref(false);
const isEmpty = ref(true);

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

const handleSearch = () => {
    isEmpty.value = false;
    if (!gameName.value) {
        filterGameList.value = gameList.value;
        return;
    }
    const keyword = gameName.value.toLowerCase();
    const filtered = gameList.value.filter((g) =>
        g.name.toLowerCase().includes(keyword)
    );

    if (!filtered.length) {
        isEmpty.value = true;
    }

    filterGameList.value = filtered;
};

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
            filterGameList.value = sortList;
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

watch(
    () => isSearch.value,
    () => {
        gameName.value = '';
        isEmpty.value = false;
        filterGameList.value = gameList.value;
    }
);
watch(
    () => currentGame.value.type,
    (newType) => {
        if (
            newType !== constant.GameType.All &&
            newType !== constant.GameType.Experience
        ) {
            const index = subMenuList.findIndex(
                (menu) => menu.type === newType
            );
            if (index !== -1) {
                const el = bannerMenusRefs.value[index]?.menuRef;
                if (el) {
                    nextTick(() => {
                        el.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    });
                }
            }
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

        <div class="px-2 pb-20">
            <SearchBar
                v-model:isSearch="isSearch"
                v-model:gameName="gameName"
                :is-empty="isEmpty"
                @search="handleSearch"
            />
            <template v-if="isSearch">
                <div>
                    <div class="flex items-center gap-x-4">
                        <img
                            src="@/assets/images/play-now/hot-game.png"
                            alt=""
                        />
                        <span class="text-gray-850">
                            {{ isEmpty ? '熱門遊戲' : '不分類遊戲' }}
                        </span>
                    </div>
                    <GameList
                        :game-list="gameList"
                        :filter-list="filterGameList"
                        :is-search="isSearch"
                    />
                </div>
            </template>
            <template v-if="!isSearch">
                <div class="flex">
                    <div>
                        <GameSideBar v-model="currentGame.type" />
                    </div>
                    <div class="px-2.5">
                        <GameTopTab />
                        <GameList :game-list="smallIconGameList" />
                        <hr class="my-2" />
                        <BannerGameList
                            v-for="(gameMenu, index) in subMenuList"
                            :menu="gameMenu"
                            :key="`bannerMenuIndex__${index}`"
                            ref="bannerMenusRefs"
                        />
                    </div>
                </div>
            </template>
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
