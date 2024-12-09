<script setup>
import { ref, computed } from 'vue';
import FavoriteBtn from '../data-entry/buttons/FavoriteBtn';
import { addToMyFavorites } from '@/api/member/favorite-game/addToMyFavorites';
import { removeFromMyFavorites } from '@/api/member/favorite-game/removeFromMyFavorites';
import { useAuthStore } from '@/stores/useAuthStore';
import ShowJackpot from '@/components/data-display/ShowJackpot';

const props = defineProps({
    horizontal: {
        type: Boolean,
        default: false
    },
    cardRadius: {
        type: Number,
        default: 0
    },
    imgUrl: String,
    favoriteBtnSize: {
        type: String,
        default: 'small',
        validator: (value) => ['big', 'small', 'mini'].includes(value)
    },
    favoriteBtnClass: {
        type: String,
        default: ''
    },
    id: {
        type: Number,
        default: 0
    },
    isFavorite: {
        type: Boolean,
        default: false
    },
    prizeX: {
        type: Number,
        default: 0
    },
    jackpotSizeClass: {
        type: String,
        default: 'w-[96px] h-[26px]'
    },
    jackpotFontSize: {
        type: String,
        default: 'small',
        validator: (value) => ['big', 'small'].includes(value)
    },
    jackpotCount: Number
});

const currentId = ref(props.id);
const isFavorite = ref(props.isFavorite);

const favoriteSize = computed(() => {
    return props.favoriteBtnSize === 'big' ? 42 : 24;
});

const favoriteClass = computed(() => {
    return props.favoriteBtnSize === 'small'
        ? `mt-[10px] ${props.favoriteBtnClass}`
        : `${props.favoriteBtnClass}`;
});

const emit = defineEmits(['error']);
const handleImgError = (event) => {
    // TODO: 這裡要加上一張預設圖片
    // event.target.src = '/images/placeholder.png';

    // TODO: 若圖片載入失敗，要 logger 到日誌
    // console.error('GameCard Error:', event);
    emit('error', event);
};

const handleFavoriteClick = async (event) => {
    // console.log('event: ', event);
    // console.log('currentId.value: ', currentId.value);

    // 避免觸發卡片的 click 事件（開啟遊戲）
    event.stopPropagation();

    if (!currentId.value) {
        console.warn('GameCard: 缺少卡片 ID 無法收藏或取消收藏');
        return;
    }

    try {
        const authStore = useAuthStore();
        const token = authStore.token;

        const response = isFavorite.value
            ? await removeFromMyFavorites(currentId.value, token)
            : await addToMyFavorites(currentId.value, token);

        if (response.status === 'ok') {
            isFavorite.value = !isFavorite.value;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const formattedPrizeX = computed(() => {
    if (props.prizeX) {
        return props.prizeX.toLocaleString();
    }
});
</script>

<template>
    <div class="game-card w-full h-full text-center relative mx-auto">
        <img
            :src="imgUrl"
            alt=""
            class="w-full h-full bg-cover"
            :class="`rounded-[${props.cardRadius}px]`"
            @error="handleImgError"
        />

        <div v-if="prizeX" class="game-count">{{ formattedPrizeX }}倍</div>
        <div
            class="relative z-10"
            :class="horizontal ? 'mt-[-50%]' : 'mt-[-108%]'"
        >
            <ShowJackpot
                v-if="props.prizeX"
                :class="jackpotSizeClass"
                :count="jackpotCount"
                :fontSize="jackpotFontSize"
            />

            <FavoriteBtn
                :size="favoriteSize"
                :class="favoriteClass"
                @click="handleFavoriteClick"
                :isFavorite="isFavorite"
            />
        </div>
    </div>
</template>

<style scoped>
.game-count {
    font-family: 'Archivo', 'PingFang TC', 'Microsoft JhengHei', sans-serif;
    font-weight: 800;
    width: fit-content;
    background-color: #452201;
    box-shadow:
        2px 4px 8px 0 rgba(69, 34, 1, 0.32),
        inset 0 -3px 0 0 #7f3f02;
    color: #fff8e4;
    text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
    border-radius: 24px;
    font-size: 13px;
    position: relative;
    top: 0;
    margin: 0 auto;
    right: -20px;
    margin-top: -14px;
    padding: 0 12px 0 12px;
    z-index: 33;
}
</style>
