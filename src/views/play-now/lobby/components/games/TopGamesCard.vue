<script setup>
import {
    ref,
    shallowRef,
    computed,
    defineAsyncComponent,
    onMounted,
    onUnmounted
} from 'vue';
import FavoriteBtn from '@/components/data-entry/buttons/FavoriteBtn';
import { addToMyFavorites } from '@/api/member/favorite-game/addToMyFavorites';
import { removeFromMyFavorites } from '@/api/member/favorite-game/removeFromMyFavorites';
import GameCard from '@/components/data-display/GameCard';
import ShowJackpot from '@/components/data-display/ShowJackpot';
import { fetchGameData } from '@/api/game/fetchGameData';
import { useAuthStore } from '@/stores/useAuthStore';
import { openSystemAlert } from '@/vue-hooks/useSystemAlert';
import { useLoading } from '@/vue-hooks/useLoading';
import { RotateCcw, Expand } from 'lucide-vue-next';
import { isSoundsOpen, gameStartSound } from '@/utils/soundsManager';
import { useMyCoins } from '@/vue-hooks/useMyCoins';

const emit = defineEmits(['startGame', 'gameLoading']);

const authStore = useAuthStore();
const token = authStore.token;

const { money, fortuneMoney } = useMyCoins();

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const props = defineProps({
    title: String,
    data: {
        type: Array,
        default: () => []
    }
});

const isFavorite = ref(false);
const handleFavoriteClick = async (event, cardId) => {
    // console.log('event: ', event);
    // console.log('cardId: ', cardId);

    // 避免觸發卡片的 click 事件（開啟遊戲）
    event.stopPropagation();

    if (!cardId) {
        console.warn('GameCard: 缺少卡片 ID 無法收藏或取消收藏');
        return;
    }

    try {
        const authStore = useAuthStore();
        const token = authStore.token;

        const response = isFavorite.value
            ? await removeFromMyFavorites(cardId, token)
            : await addToMyFavorites(cardId, token);

        if (response.status === 'ok') {
            isFavorite.value = !isFavorite.value;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const randomJackpot = () => {
    return Math.floor(Math.random() * 1000000);
};

const randomPrizeX = () => {
    return Math.floor(Math.random() * 100000);
};

const startGame = async (gameID) => {
    console.log('top cards 開啟遊戲喔！');
    console.log(
        '目前我有多少錢？ ',
        money.value,
        '多少幸運幣？',
        fortuneMoney.value
    );

    const authStore = useAuthStore();
    const token = authStore.token;

    try {
        const response = await fetchGameData(gameID, token);
        // console.log('fetchGameData API response: ', response);

        // 開啟遊戲
        if (response.status === 'ok' && response.data.url) {
            // console.log('game url 不為空，開啟遊戲');

            // 進入遊戲的提示音效
            if (isSoundsOpen.value) {
                gameStartSound.currentTime = 0;
                gameStartSound.play();
            }

            emit('startGame', response.data.url);
        }

        // 彈出系統提示
        if (response.data.statusCode === -1) {
            // console.log('『系統錯誤，請聯繫客服人員』');
            openSystemAlert();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
        openSystemAlert();
    }
};
</script>

<template>
    <!-- 上方遊戲卡片: new & popular  -->
    <div
        class="top-games-card relative w-[88%] left-[50%] translate-x-[-50%] h-[300px] top-0 mt-[48px] mb-[8px] active text-[#ffffff] flex justify-start items-start flex-row pt-[50px] pr-0 pb-[24px] pl-[2px]"
    >
        <div
            class="game-card-title w-[210px] h-[70px] absolute top-[-35px] left-[50%]"
        >
            <div
                class="title-text-box font-stretch-90 text-[19px] font-extrabold text-[#fff8e4] text-center mt-[8px]"
            >
                <div class="mt-[20px] text-[17px]">{{ props.title }}</div>
            </div>
        </div>

        <div class="tall-card-box">
            <button @click.stop="startGame(props.data[0].gameUrl)">
                <div class="game-card tall-card w-[97px] h-[180px]">
                    <div clsss="w-full h-full">
                        <img
                            :src="`${apiBaseUrl}/file/${props.data[0].imageH5}`"
                            alt=""
                            effect="blur"
                            class="object-cover w-[97px] h-[110%] bg-[#172a28] absolute top-0"
                        />

                        <div
                            class="w-full h-[20px] absolute top-0 left-0 mt-[155%]"
                        >
                            440,796倍
                        </div>
                    </div>

                    <div class="relative z-10">
                        <ShowJackpot
                            class="w-[96px] h-[26px] mt-[-43%]"
                            :count="randomJackpot()"
                            fontSize="small"
                        />
                    </div>
                    <FavoriteBtn
                        :id="props.data[0].id"
                        class="mt-[-50px]"
                        @click="
                            (event) =>
                                handleFavoriteClick(event, props.data[0].id)
                        "
                        :isFavorite="props.data[0].isFavorite"
                    />
                </div>
            </button>
        </div>

        <div class="s-card-content">
            <div
                v-for="(item, index) in props.data.slice(1, 3)"
                :key="item.id"
                class="s-card-box"
                :class="{ 'mt-[12px]': index === 1 }"
            >
                <button @click.stop="startGame(item.gameUrl)">
                    <GameCard
                        :imgUrl="`${apiBaseUrl}/file/${item.imageH5}`"
                        :cardRadius="34"
                        favoriteBtnSize="mini"
                        class="game-card s-card"
                        :id="item.id"
                        jackpotFontSize="small"
                        :jackpotCount="randomJackpot()"
                        :isFavorite="item.isFavorite"
                        :prizeX="randomPrizeX()"
                    />
                </button>
            </div>
        </div>

        <div class="s-card-content">
            <div
                v-for="(item, index) in props.data.slice(3, 5)"
                :key="item.id"
                class="s-card-box"
                :class="{ 'mt-[12px]': index === 1 }"
            >
                <button @click="startGame(item.gameUrl)">
                    <GameCard
                        :imgUrl="`${apiBaseUrl}/file/${item.imageH5}`"
                        :cardRadius="34"
                        favoriteBtnSize="mini"
                        class="game-card s-card"
                        :id="item.id"
                        jackpotFontSize="small"
                        :jackpotCount="randomJackpot()"
                        :isFavorite="item.isFavorite"
                        :prizeX="randomPrizeX()"
                    />
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.top-games-card {
    background-image: radial-gradient(
        circle,
        rgba(190, 86, 143, 1) 0%,
        rgba(92, 40, 103, 1) 100%
    );
    flex-shrink: 0;
    z-index: -1;
    opacity: 0.72;

    &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 96%;
        height: 96%;
        border-image: url(@/assets/images/play-now/top-games-frame.png) 65
            fill/38px round;
        z-index: -1;
    }

    .game-card-title {
        background-image: url(@/assets/images/play-now/game-card-cloth-strip.png);
        background-size: 100% 100%;
        -webkit-transform: translate(-50%, 0);
        transform: translate(-50%, 0);

        .title-text-box {
            text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
        }
    }

    .game-card {
        position: relative;

        img {
            width: 100%;
            height: 100%;
            border-radius: 34px;
        }

        .show-jackpot {
            width: 99px;
            height: 26px;
            background-image: url(@/assets/images/play-now/jackpot-bg.png);
            background-position: center;
            background-size: 100% 100%;
            position: absolute;
            top: -4px;
            left: 50%;
            -webkit-transform: translateX(-50%);
            transform: translateX(-50%);

            .count {
                width: 100%;
                height: 100%;
                padding: 4px 0 12px 0;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
                font-size: 12px;
                font-weight: 800;
                font-stretch: 90%;
                color: #fff8e4;
                text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
            }
        }
    }

    .s-card-content {
        width: 30%;
        margin: -10px 1px 0 1px;
        height: 100%;

        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: column;
        flex-wrap: wrap;

        .s-card-box {
            .s-card {
                width: 95px;
                height: 95px;
                position: relative;
                margin-bottom: 4px;

                border-radius: 9%;
                box-shadow: 0 4px 8px 0 rgba(69, 34, 1, 0.48);
            }
        }
    }

    .tall-card-box {
        width: 30%;
        height: 100%;
        margin-left: 16px;

        .tall-card {
            flex-shrink: 0;
            background-color: #452201;
            box-shadow:
                2px 4px 8px 0 rgba(69, 34, 1, 0.32),
                inset 0 -3px 0 0 #7f3f02;
            color: #fff8e4;
            text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
            border-radius: 34px;
            top: 0;
            margin-top: 44px;
            padding-bottom: 4px;

            img {
                width: 100%;
                height: 110%;
                margin-top: -48px;
                border-radius: 34px;
            }

            .game-count {
                font-size: 14px;
                font-weight: 800;
                font-stretch: 90%;
                color: #fff8e4;
                text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
            }

            .show-jackpot {
                width: 90%;
                height: 26px;
                background-image: url(@/assets/images/play-now/jackpot-bg.png);
                background-position: center;
                background-size: 100% 100%;
                position: absolute;
                top: -12px;
                left: 50%;
                -webkit-transform: translateX(-50%);
                transform: translateX(-50%);

                .count {
                    width: 100%;
                    height: 100%;
                    padding: 4px 0 8px;
                    font-size: 12px;
                }
            }
        }
    }
}

.top-games-card.active {
    margin-left: 0;
    z-index: 0;
    opacity: 1;
}
</style>
