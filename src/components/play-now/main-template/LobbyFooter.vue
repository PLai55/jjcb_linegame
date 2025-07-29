<script setup>
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';

import { useChatServiceStore } from '@/stores/chatServiceStore';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    onMounted
} from 'vue';
import FooterExtra from '../footerExtra/FooterExtra.vue';

const props = defineProps({
    showGoTop: {
        type: Boolean,
        default: false
    }
});

const { hasNewGfit, hasNewMail, hasClub, hasClubRights } =
    storeToRefs(useUserInfoStore());

const { notify } = storeToRefs(useChatServiceStore());

// 使用統一的 popup 管理
const popupManager = inject('popupManager');

const clubItem = computed(() => {
    if (!hasClub.value) {
        return {
            text: '我的',
            content: markRaw(
                defineAsyncComponent(
                    () => import('@/components/play-now/mine/Mine.vue')
                )
            ),
            title: ['個人中心', '遊戲紀錄', '儲值紀錄'],
            defaultActiveIndex: 0,
            vip: 0,
            icon: new URL('@/assets/images/play-now/user.webp', import.meta.url)
        };
    }
    if (hasClubRights.value) {
        return {
            text: '公會',
            content: markRaw(
                defineAsyncComponent(
                    () => import('@/components/play-now/club/ClubIndex.vue')
                )
            ),
            title: ['我的公會', '公會說明'],
            defaultActiveIndex: 0,
            vip: 0,
            icon: new URL('@/assets/images/play-now/club.webp', import.meta.url)
        };
    }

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
        text: '商城',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/charge/Charge.vue')
            )
        ),
        title: '商城',
        vip: 0,
        icon: new URL('@/assets/images/play-now/shop.webp', import.meta.url)
    },
    {
        text: '信箱',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/mail/Mail.vue')
            )
        ),
        title: '信箱',
        vip: 0,
        icon: new URL('@/assets/images/play-now/mail.webp', import.meta.url)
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
                <div class="menu-item text-[#333333] relative">
                    <FooterExtra @open-popup="(item) => openPopup(item)" />
                </div>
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
                    <!-- <div
                        v-if="item.title === '商城' && isFirstCharge"
                        class="absolute -translate-y-16 w-44"
                    >
                        <img
                            src="@/assets/images/play-now/event/hint.webp"
                            alt=""
                            class="w-full h-full"
                        />
                    </div> -->
                    <NotificationDot
                        v-if="item.text === '贈禮' && hasNewGfit"
                        class="top-1 right-5"
                    />
                    <NotificationDot
                        v-if="
                            item.text === '信箱' && (notify.mail || hasNewMail)
                        "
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
