<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    computed,
    hydrateOnVisible,
    markRaw
} from 'vue';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { Apple, Gift, Store, Mail, User } from 'lucide-vue-next';
import PopupBox from '@/components/feedback/PopupBox_test';
import FooterIcon from '../components/footer/FooterIcon';
import { useLoading } from '@/vue-hooks/useLoading';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair.vue';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('banner', emit);
const pageStack = ref([]); // 用來追蹤 PopupBox 的頁面堆疊

const menuItems = shallowRef([
    {
        icon: 'activities',
        text: '活動',
        content: defineAsyncComponent(
            () => import('../nav-views/Promotions.vue')
        ),
        title: ['活動', '公告']
    },
    {
        icon: 'gift',
        text: '贈禮',
        content: defineAsyncComponent(() => import('../v1/nav-views/Gift.vue')),
        title: '贈禮'
    },
    {
        icon: 'shop',
        text: '商城',
        content: markRaw(
            defineAsyncComponent(() => import('../v1/nav-views/Charge.vue'))
        ),
        title: '商城'
    },
    {
        icon: 'chat',
        text: '聊天',
        content: defineAsyncComponent(() => import('../v1/nav-views/Chat.vue')),
        title: '聊天'
    },
    {
        icon: 'profile',
        text: '我的',
        content: defineAsyncComponent(() => import('../v1/nav-views/Mine.vue')),
        title: ['個人中心', '遊戲紀錄', '遊戲中心'],
        defaultActiveIndex: 0
    }
]);

const currentTitleText = ref(null);
const currentTitle = ref(null);
const currentPageData = ref(null);
const currentContent = shallowRef(null);
const showPopup = ref(false);
const setReturnable = ref(false);
const activeIndex = ref(0);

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

function openPopup(item) {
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
    console.log(pageInfo);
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

onMounted(async () => {
    emit('componentLoaded');
});
</script>

<template>
    <footer class="max-w-[430px] w-full fixed bottom-0 z-50 p-0 translate-z-0">
        <div class="footer-menu w-full h-[70px] relative bg-top-center">
            <nav class="menu-grid">
                <div
                    v-for="item in menuItems"
                    :key="item.text"
                    @click="openPopup(item)"
                    class="menu-item"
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
