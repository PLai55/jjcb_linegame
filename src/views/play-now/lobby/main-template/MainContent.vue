<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    nextTick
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

// 懸浮球: 先暫時關閉
// import GoChatBubble from '@/components/data-entry/bubbles/GoChatBubble';
// import GoShortcutBubble from '@/components/data-entry/bubbles/GoShortcutBubble';
// import LineShareBubble from '@/components/data-entry/bubbles/LineShareBubble';

const emit = defineEmits(['componentLoaded', 'gameLoading']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('main', emit);

registerChild('banner');
registerChild('gameTabs');
registerChild('activeGameComponent');

const components = {
    AllGames: defineAsyncComponent(() => import('../game-views/AllGames.vue')),
    FavoriteGames: defineAsyncComponent(
        () => import('../game-views/FavoriteGames.vue')
    ),
    SingleTypeGames: defineAsyncComponent(
        () => import('../game-views/SingleTypeGames.vue')
    ),
    SearchGames: defineAsyncComponent(
        () => import('../game-views/SearchGames.vue')
    )
};

// 預設顯示全部遊戲
const ActiveGameComponent = shallowRef(components['AllGames']);

const currComponentID = ref(null);
// 顯示不同遊戲分類的版型
const updateActiveTab = (componentName, componentID) => {
    // console.log('顯示不同遊戲分類的版型', componentName, componentID);
    ActiveGameComponent.value = components[componentName];
    currComponentID.value = componentID;
};

onMounted(() => {
    nextTick(() => {
        emit('componentLoaded');
    });
});
</script>

<template>
    <div
        class="main-scroll-area max-w-[430px] w-full h-full overflow-y-scroll scroll-smooth"
        ref="scrollParent"
    >
        <Banner @componentLoaded="setChildLoaded('banner')" />
        <GameTabs
            @update:activeTab="updateActiveTab"
            @componentLoaded="setChildLoaded('gameTabs')"
        />

        <div class="game-content pb-[150px] px-[16px]">
            <component
                :is="ActiveGameComponent"
                class="pt-[8px]"
                :typeID="currComponentID"
                @componentLoaded="setChildLoaded('activeGameComponent')"
                @gameLoading="(value) => $emit('gameLoading', value)"
            />
        </div>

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
