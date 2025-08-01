<script setup>
import PopupBox from '@/components/feedback/PopupBox';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import BindPhonePopup from '@/components/play-now/popup/BindPhonePopup.vue';
import { useGameManagement } from '@/composables/useGameManagement';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { usePoup } from '@/composables/usePopup';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { BGMPlay, BGMStop, isBGMPlaying } from '@/utils/bgmManager';
import {
    defaultInit,
    isSoundsOpen,
    normalBtnSound
} from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    markRaw,
    nextTick,
    onMounted,
    provide,
    ref,
    shallowRef,
    watch
} from 'vue';
import Wallet from './Wallet.vue';
import NotificationDot from '@/components/play-now/NotificationDot.vue';

const { fetchAvatarList, getAvatar } = useAvatarStore();

const { goBack } = useGameManagement();
const { hasNewMail } = storeToRefs(useUserInfoStore());
const { open } = usePoup();
const item = shallowRef([
    {
        content: defineAsyncComponent(
            () => import('@/components/play-now/mine/Mine.vue')
        ),
        title: ['個人', '好友', '信箱', '紀錄'],
        defaultActiveIndex: 0
    },
    {
        icon: 'shop',
        text: '商城',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/charge/Charge.vue')
            )
        ),
        title: '商城'
    }
]);

const emit = defineEmits(['componentLoaded']);

const { officialProfile } = storeToRefs(useUserInfoStore());
const showPopup = ref(false);
const currentTitle = ref(null);
const currentTitleText = ref(null);
const setReturnable = ref(false);

const currentContent = shallowRef(null);
const currentPageData = ref(null);
const pageStack = ref([]); // 用來追蹤 PopupBox 的頁面堆疊

const midairCurrentTitle = ref(null);
const midairCurrentContent = shallowRef(null);
const showPopupMidair = ref(false);
const activeIndex = ref(0);

const currentLevel = computed(() => {
    if (pageStack.value.length === 0) return 1;
    return pageStack.value[pageStack.value.length - 1].level;
});

const isUnboundPhone = computed(
    () => officialProfile.value.phone === '' && officialProfile.value.vip === 0
);

function updateTitle(newTitle) {
    currentTitle.value = newTitle;
}

function setReturnableStatus(bool) {
    setReturnable.value = bool;
}

function openMyProfile() {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    currentTitle.value = item.value[0].title;
    currentContent.value = item.value[0].content;

    if (
        Array.isArray(item.value[0].title) &&
        item.value[0].defaultActiveIndex !== undefined
    ) {
        activeIndex.value = item.value[0].defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showPopup.value = true;
}

function openTopup() {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    pageStack.value = [
        {
            title: item.value[1].title,
            titleText: item.value[1].titleText,
            content: item.value[1].content,
            defaultActiveIndex: item.value[1].defaultActiveIndex,
            level: 1 // 第一層 (PopupBox 第一頁)
        }
    ];

    currentTitleText.value = item.value[1].titleText;
    currentTitle.value = item.value[1].title;
    currentContent.value = item.value[1].content;

    if (
        Array.isArray(item.value[1].title) &&
        item.value[1].defaultActiveIndex !== undefined
    ) {
        activeIndex.value = item.value[1].defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showPopup.value = true;
}

const openSetting = () => {
    midairCurrentTitle.value = '設定';
    midairCurrentContent.value = defineAsyncComponent(
        () => import('@/components/play-now/Setting.vue')
    );
    showPopupMidair.value = true;
};

const openVIP = () => {
    midairCurrentTitle.value = 'VIP';
    midairCurrentContent.value = defineAsyncComponent(
        () => import('@/components/play-now/vip/VipInfo.vue')
    );
    showPopupMidair.value = true;
};

const openPopupMidair = (title, content) => {
    midairCurrentTitle.value = title;
    midairCurrentContent.value = content;
    showPopupMidair.value = true;
};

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

const isBGMPlayingRef = ref(null);

// 提供背景音樂狀態給子組件
provide('isBGMPlaying', isBGMPlayingRef);

// 處理背景音樂的初始狀態
const handleBGMPlayingDefault = () => {
    if (localStorage.getItem('is_bgm_playing') === null) {
        const { data: defaultVal } = useLocalStorage('is_bgm_playing', true); // 默認設置為 true
        isBGMPlayingRef.value = defaultVal.value;
    } else {
        isBGMPlayingRef.value = useLocalStorage.read('is_bgm_playing');
    }

    // 設置背景音樂播放狀態
    if (isBGMPlayingRef.value && !isBGMPlaying()) {
        BGMPlay();
    } else if (!isBGMPlayingRef.value && isBGMPlaying()) {
        BGMStop();
    }
};

// 監聽開關的狀態變化
watch(isBGMPlayingRef, (newVal, oldVal) => {
    if (newVal !== oldVal) {
        useLocalStorage.write('is_bgm_playing', newVal);

        if (newVal && !isBGMPlaying()) {
            BGMPlay();
        } else if (!newVal && isBGMPlaying()) {
            BGMStop();
        }
    }
});

const checkBindPhoneReminder = () => {
    // 如果已經綁定過手機，則不顯示
    if (!isUnboundPhone.value) {
        return;
    }

    const reminderData = JSON.parse(localStorage.getItem('bindPhoneReminder'));
    if (!reminderData) {
        open(BindPhonePopup, {
            onOpenMine: () => openMyProfile()
        });
        return;
    }

    const { value, expiry } = reminderData;
    const now = Date.now();

    // 如果有勾選今日不再顯示並且還在提醒期限內，則不顯示
    if (value && now < expiry) {
        return;
    }

    if (now > expiry) {
        localStorage.removeItem('bindPhoneReminder');
        open(BindPhonePopup, {
            onOpenMine: () => openMyProfile()
        });
        return;
    }
};

onMounted(async () => {
    defaultInit(); // 初始化音效設定
    handleBGMPlayingDefault();

    await fetchAvatarList();
    nextTick(() => {
        checkBindPhoneReminder();
        emit('componentLoaded');
    });
});
</script>

<template>
    <header class="w-full">
        <div
            class="bg-lobby flex justify-between items-center w-full px-4 py-2.5"
        >
            <!-- LOGO -->
            <div class="header-logo"></div>
            <!-- <img
                src="@/assets/images/play-now/logo_mini.webp"
                class="h-10 max-w-32 cursor-pointer"
                alt=""
                @click="goBack"
            /> -->
            <!-- Profile -->
            <div class="flex items-center gap-x-2 relative">
                <img
                    :src="
                        getAvatar(
                            officialProfile.seqUserId,
                            officialProfile.avatar
                        )
                    "
                    alt="頭像"
                    class="w-10 h-10 border-4 border-[#A47B6A] rounded-full cursor-pointer"
                    @click="openMyProfile"
                />
                <NotificationDot v-if="hasNewMail" class="top-0 left-0" />
                <div class="flex flex-col">
                    <div class="text-sm font-medium tracking-widest">
                        {{ officialProfile.nickName }}
                    </div>
                    <button
                        class="vip rounded-md w-fit px-2 font-bold text-sm"
                        type="button"
                        @click="openVIP"
                    >
                        VIP{{ officialProfile.vip }}
                    </button>
                </div>
                <!-- Setting Icon -->
                <img
                    src="@/assets/images/play-now/setting.webp"
                    alt="設定"
                    class="cursor-pointer h-8"
                    @click="openSetting"
                />
            </div>
        </div>
        <!-- Wallet -->
        <Wallet
            :amount-pay="officialProfile.amountPay"
            :amount-free="officialProfile.amountFree"
            @open-topup="openTopup"
        />
    </header>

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
        @close="showPopupMidair = false"
        @openPopupMidair="openPopupMidair"
    />
</template>

<style scoped>
.vip {
    background: linear-gradient(
        360deg,
        #ffe991 0%,
        #ffd135 84.62%,
        #ffed95 100%
    );

    color: #50320e;
    text-shadow: 0px 2px 0 #ffffff;
}

.tip-content {
    border: 1px solid rgba(255, 214, 127, 0.3);
    backdrop-filter: blur(4px);
}

@keyframes bounce {
    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(4px);
    }
}
</style>
