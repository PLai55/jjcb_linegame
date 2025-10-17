<script setup>
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import { useReminderPopup } from '@/composables/useReminderPopup';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    onMounted
} from 'vue';

const { showReminder } = useReminderPopup();
const props = defineProps({
    showGoTop: {
        type: Boolean,
        default: false
    }
});

const { hasNewGfit, hasClubRights, hasClub } = storeToRefs(useUserInfoStore());

// 使用統一的 popup 管理
const popupManager = inject('popupManager');
const { setReturnable } = popupManager;
const clubItem = computed(() => {
    setReturnable(false);
    // 若已勾選公會同意後直接進入公會
    if (hasClubRights.value) {
        return {
            text: '公會',
            content: markRaw(
                defineAsyncComponent(
                    () => import('@/components/play-now/club/ClubIndex.vue')
                )
            ),
            title: ['我的公會', '全部公會', '公會說明'],
            defaultActiveIndex: hasClub.value ? 0 : 1,
            vip: 0,
            icon: new URL('@/assets/images/play-now/club.webp', import.meta.url)
        };
    }
    // 若無，需要打開公會權益
    return {
        text: '公會',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/club/ClubAgreement.vue')
            )
        ),
        defaultActiveIndex: 0,
        vip: 0,
        icon: new URL('@/assets/images/play-now/club.webp', import.meta.url)
    };
});

const menuItems = computed(() => [
    {
        text: '贈禮',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/gift/Gift.vue')
            )
        ),
        title: '贈禮',
        vip: 0,
        icon: new URL('@/assets/images/play-now/gift.webp', import.meta.url)
    },
    {
        icon: new URL(
            '@/assets/images/play-now/icon_event.webp',
            import.meta.url
        ),
        text: '活動',
        content: defineAsyncComponent(
            () => import('@/components/play-now/promotions/Promotions.vue')
        ),
        title: ['活動', '公告'],
        vip: 0
    },
    {
        text: '商城',
        content: null,
        title: '商城',
        vip: 0,
        icon: new URL('@/assets/images/play-now/shop.webp', import.meta.url)
    },
    {
        icon: new URL(
            '@/assets/images/play-now/icon_ranking.webp',
            import.meta.url
        ),
        text: '排行榜',
        content: defineAsyncComponent(
            () => import('@/components/play-now/rankingList/RankingList.vue')
        ),
        title: ['常勝排行榜', '幸運排行榜', '富豪排行榜'],
        vip: 0
    },
    clubItem.value
]);

const emit = defineEmits(['componentLoaded', 'scrollToTop']);

// provide 功能已統一在 PlayNowLayout 中處理

async function openPopup(item) {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }
    if (item.text === '商城') {
        await showReminder('商城儲值功能已關閉');
        return;
    }
    popupManager.openPopup(item);
}

onMounted(async () => {
    emit('componentLoaded');
});

defineExpose({ openPopup });
</script>

<template>
    <footer class="w-full max-w-450 fixed bottom-0 z-10 p-0 translate-z-0">
        <div class="bg-lobby w-full h-[70px] relative bg-top-center">
            <nav class="menu-grid">
                <div
                    v-for="item in menuItems"
                    :key="item.text"
                    @click="openPopup(item)"
                    class="menu-item relative"
                >
                    <img :src="item.icon" class="w-8 h-8" alt="" />
                    <div
                        class="text relative text-[#333333] text-sm font-stretch-90"
                    >
                        {{ item.text }}
                    </div>
                    <NotificationDot
                        v-if="item.text === '贈禮' && hasNewGfit"
                        class="top-1 right-5"
                    />
                </div>
            </nav>
        </div>
    </footer>
</template>

<style scoped>
.menu-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    width: 100%;
    height: 100%;
}

.menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 100%;
    cursor: pointer;
}
</style>
