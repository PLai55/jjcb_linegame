<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    computed,
    markRaw
} from 'vue';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import PopupBox from '@/components/feedback/PopupBox';
import OpenChatButton from '@/components/play-now/chat/OpenChatButton.vue';
import FooterIcon from '@/components/play-now/FooterIcon';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair.vue';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { Lock } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { showReminder } from '@/components/play-now/popup/popupService';
import { storeToRefs } from 'pinia';

const menuItems = shallowRef([
    {
        icon: 'activities',
        text: '活動',
        content: defineAsyncComponent(
            () => import('@/components/play-now/promotions/Promotions.vue')
        ),
        title: ['活動', '公告'],
        vip: 0
    },
    {
        icon: 'gift',
        text: '贈禮',
        content: defineAsyncComponent(
            () => import('@/components/play-now/gift/Gift.vue')
        ),
        title: '贈禮',
        vip: 2
    },
    {
        icon: 'shop',
        text: '商城',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/charge/Charge.vue')
            )
        ),
        title: '商城',
        vip: 0
    },
    {
        icon: 'mail',
        text: '信箱',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/mail/Mail.vue')
            )
        ),
        title: '信箱',
        vip: 0
    },
    {
        icon: 'profile',
        text: '我的',
        content: defineAsyncComponent(
            () => import('@/components/play-now/mine/Mine.vue')
        ),
        title: ['個人中心', '遊戲紀錄', '儲值紀錄'],
        defaultActiveIndex: 0,
        vip: 0
    }
]);

const chatItem = shallowRef({
    icon: 'chat',
    text: '聊天',
    content: markRaw(
        defineAsyncComponent(
            () => import('@/components/play-now/chat/Chat.vue')
        )
    ),
    title: '聊天',
    vip: 0
});

const emit = defineEmits(['componentLoaded']);
const { getVIPLevel, hasNewGfit } = useUserInfoStore();
const { newNotify } = storeToRefs(useUserInfoStore());
const myVipLevel = computed(() => {
    return getVIPLevel();
});

const currentTitleText = ref(null);
const currentTitle = ref(null);
const currentPageData = ref(null);
const currentContent = shallowRef(null);
const showPopup = ref(false);
const setReturnable = ref(false);
const activeIndex = ref(0);
const pageStack = ref([]); // 用來追蹤 PopupBox 的頁面堆疊

const showPopupMidair = ref(false);
const midairCurrentTitle = ref(null);
const midairCurrentContent = shallowRef(null);
const midairCurrentProps = ref(null);

function updateTitle(newTitle) {
    currentTitle.value = newTitle;
}

function setReturnableStatus(bool) {
    setReturnable.value = bool;
}

async function openPopup(item) {
    if (item.vip > myVipLevel.value) {
        await showReminder('VIP等級不足，無法使用該功能').then(() => {
            openPopupMidair(
                'VIP',
                defineAsyncComponent(
                    () => import('@/components/play-now/vip/VipInfo.vue')
                )
            );
        });
        return;
    }
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }

    // 清空 PopupBox 的頁面堆疊並加入第一頁
    pageStack.value = [
        {
            title: item.title,
            titleText: item.titleText,
            content: item.content,
            defaultActiveIndex: item.defaultActiveIndex,
            level: 1 // 第一層 (PopupBox 第一頁)
        }
    ];

    currentTitleText.value = item.titleText;
    currentTitle.value = item.title;
    currentContent.value = item.content;

    if (Array.isArray(item.title) && item.defaultActiveIndex !== undefined) {
        activeIndex.value = item.defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showPopup.value = true;
}

// 處理 PopupBox 的頁面導航
function navigateToPage(pageInfo) {
    const currentLevel =
        pageStack.value.length > 0
            ? pageStack.value[pageStack.value.length - 1].level
            : 0;

    pageStack.value.push({
        ...pageInfo,
        level: currentLevel + 1 // 新頁面的層級為當前層級 + 1
    });

    currentTitleText.value = pageInfo.titleText;
    currentTitle.value = pageInfo.title;
    currentContent.value = pageInfo.content;
    if (pageInfo.pageData) {
        currentPageData.value = pageInfo.pageData;
    }

    if (
        Array.isArray(pageInfo.title) &&
        pageInfo.defaultActiveIndex !== undefined
    ) {
        activeIndex.value = pageInfo.defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }
}

function handleBack() {
    // 如果堆疊中有多於一頁
    if (pageStack.value.length > 1) {
        // 移除當前頁面
        pageStack.value.pop();
        // 獲取上一頁的信息
        const previousPage = pageStack.value[pageStack.value.length - 1];

        // 更新顯示內容
        currentTitleText.value = previousPage.titleText;
        currentTitle.value = previousPage.title;
        currentContent.value = previousPage.content;

        if (
            Array.isArray(previousPage.title) &&
            previousPage.defaultActiveIndex !== undefined
        ) {
            activeIndex.value = previousPage.defaultActiveIndex;
        } else {
            activeIndex.value = 0;
        }
    } else {
        // 如果只有一頁，則關閉整個 PopupBox
        showPopup.value = false;
    }
}

function openPopupMidair(title, content, props) {
    midairCurrentTitle.value = title;
    midairCurrentContent.value = content;
    midairCurrentProps.value = props;
    showPopupMidair.value = true;
}

const currentLevel = computed(() => {
    if (pageStack.value.length === 0) return 1;
    return pageStack.value[pageStack.value.length - 1].level;
});

const isEnabled = (item) => {
    const myVipLevel = getVIPLevel();
    return myVipLevel >= item.vip;
};

onMounted(async () => {
    emit('componentLoaded');
});
</script>

<template>
    <footer class="w-full max-w-450 fixed bottom-0 z-10 p-0 translate-z-0">
        <div class="absolute right-0 bottom-20">
            <OpenChatButton @open-chat="openPopup(chatItem)" />
        </div>
        <div class="footer-menu w-full h-[70px] relative bg-top-center">
            <nav class="menu-grid">
                <div
                    v-for="item in menuItems"
                    :key="item.text"
                    @click="openPopup(item)"
                    class="menu-item relative"
                >
                    <component
                        :is="FooterIcon"
                        :target="item.icon.toLowerCase()"
                        v-if="item.icon !== 'shop'"
                        class="h-[25px]"
                    />
                    <component
                        v-else
                        :is="FooterIcon"
                        :active="true"
                        :target="item.icon.toLowerCase()"
                        class="h-[55px] mt-[-29px]"
                    />
                    <div
                        class="text relative font-bold text-[#a5937e] text-[12px] font-stretch-90"
                    >
                        {{ item.text }}
                    </div>
                    <div
                        v-if="!isEnabled(item)"
                        class="absolute flex items-center px-2 rounded-md bg-gradient-yellow"
                    >
                        <Lock class="w-3 h-3 mr-0.5" />
                        <span class="text-xs font-bold">VIP{{ item.vip }}</span>
                    </div>
                    <NotificationDot
                        v-if="item.text === '贈禮' && hasNewGfit()"
                        class="top-1 right-5"
                    />
                    <NotificationDot
                        v-if="item.text === '信箱' && newNotify.mail"
                        class="top-1 right-5"
                    />
                </div>
            </nav>
        </div>
    </footer>

    <PopupBox
        :isOpen="showPopup"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        :title="currentTitleText"
        :returnable="setReturnable"
        :activeTab="activeIndex"
        :currentLevel="currentLevel"
        @close="showPopup = false"
        :updateTitle="updateTitle"
        :openPopup="openPopup"
        :navigateToPage="navigateToPage"
        :onBack="handleBack"
        @openPopupMidair="openPopupMidair"
        :setReturnable="setReturnableStatus"
        :pageData="currentPageData"
    />

    <PopupBoxMidair
        :isOpen="showPopupMidair"
        :titleComponent="midairCurrentTitle"
        :contentComponent="midairCurrentContent"
        :contentProps="midairCurrentProps"
        @openPopupMidair="openPopupMidair"
        @close="showPopupMidair = false"
    />
</template>

<style scoped>
.footer-menu {
    background-image: linear-gradient(
        180deg,
        rgba(151, 12, 12, 1) 0%,
        rgba(69, 21, 21, 1) 100%
    );
    background-size: 100% 100%;
    border-bottom-width: 1px;
    border-color: #70412d;
}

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
