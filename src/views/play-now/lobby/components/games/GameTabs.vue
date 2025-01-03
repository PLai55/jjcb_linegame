<script setup>
import { ref, onMounted } from 'vue';
import { Search, X } from 'lucide-vue-next';
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';
import { gameTypes } from '@/api/game/gameTypes';
import { useLoading } from '@/vue-hooks/useLoading';
import searchIcon from '@/assets/images/play-now/search-icon.png';

const tabItems = ref([
    { text: '全部', name: 'AllGames', typeID: null },
    { text: '最愛', name: 'FavoriteGames', typeID: null },
    { text: '', name: 'SingleTypeGames', typeID: 0 },
    { text: '', name: 'SingleTypeGames', typeID: 0 },
    { text: '', name: 'SingleTypeGames', typeID: 0 },
    { text: '', name: 'SingleTypeGames', typeID: 0 },
    { text: '搜尋', name: 'SearchGames', typeID: null }
]);

const selectedTab = ref(0);
const emit = defineEmits(['update:activeTab', 'componentLoaded']);

function selectTab(index) {
    if (isSoundsOpen.value) {
        subMenuBtnSound.currentTime = 0;
        subMenuBtnSound.play();
    }

    selectedTab.value = index;
    emit(
        'update:activeTab',
        tabItems.value[index].name,
        tabItems.value[index].typeID
    ); // 僅發送元件名稱
}

// 處理上滑置頂固定 tabs
// const isSticky = inject('isStickyRef');

const getGameTypes = async () => {
    try {
        const response = await gameTypes();
        // console.log('gameTypes API Response:', response);

        if (response.status === 'ok') {
            const list = response.data.list;

            // 更新 tabItems 的 text
            // ========================================
            // 此為固定的四個分類，若 API 回傳的數量有變動，則前端也需調整
            // 1: 熱門, 2: 電子, 3: 棋牌, 4: 真人
            // ========================================
            for (let i = 0; i < 4; i++) {
                tabItems.value[i + 2].text = list[i + 1];
                tabItems.value[i + 2].typeID = i + 1;
            }
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    getGameTypes();
    emit('componentLoaded');
});
</script>

<template>
    <!-- <div class="game-tabs" :class="{ 'is-sticky': isSticky }"> -->
    <div class="game-tabs">
        <div class="item-box backdrop-blur-[2px]">
            <button
                type="button"
                v-for="(item, index) in tabItems"
                :key="item.text"
                class="item font-stretch-90"
                :class="[
                    'item',
                    {
                        'btn-search': index === tabItems.length - 1,
                        active: index === selectedTab
                    }
                ]"
                @click="selectTab(index)"
            >
                <!-- 最後一個 item: 搜尋按鈕，為獨立樣式 -->
                <template v-if="index === tabItems.length - 1">
                    <template v-if="index === selectedTab">
                        <X :stroke-width="3" @click.stop="selectTab(0)" />
                    </template>
                    <template v-else>
                        <img :src="searchIcon" alt="搜尋" class="w-6 h-6" />
                    </template>
                </template>
                <template v-else>
                    {{ item.text }}
                </template>
            </button>
        </div>
    </div>
</template>

<style scoped>
.is-sticky {
    position: fixed;
    top: 82px;
    left: calc(50% - 180px);
    z-index: 1000;
}

.game-tabs {
    width: fit-content;
    min-width: 340px;
    max-width: 360px;
    margin: 10px auto 0 auto;

    .item-box {
        height: 40px;
        border-radius: 100px;

        padding: 0px 4px;
        background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
        box-shadow:
            0 8px 16px 0 rgba(69, 34, 1, 0.32),
            inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
            inset 0 2px 1px 0 #fafafa;
        text-shadow: 1px 1px 0 #fff8e4;
        color: #765b3e;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;

        .item {
            min-width: 48px;
            height: 32px;
            padding: 0 4px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
            color: #765b3e;
            text-shadow: 1px 1px 0 #fff8e4;
            font-size: 14px;
            font-weight: 800;
        }

        .item.active {
            height: 32px;
            box-shadow:
                0 8px 16px 0 rgba(51, 89, 242, 0.48),
                inset -2px -4px 2px 0 rgba(35, 163, 251, 0.72),
                inset 0 2px 0 0 rgba(255, 253, 247, 0.32);
            background-image: linear-gradient(115deg, #61a2ff, #0033ff);
            border-radius: 100px;
            text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
            color: #fff8e4;
        }

        .item.btn-search {
            min-width: 40px;
        }
    }
}
</style>
