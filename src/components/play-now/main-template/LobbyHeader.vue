<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    watch,
    provide,
    nextTick,
    onActivated,
    onUnmounted,
    computed,
    markRaw
} from 'vue';
import PopupBox from '@/components/feedback/PopupBox';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import FortuneGoldPopup from '@/components/play-now/popup/FortuneGoldPopup.vue';
import BindPhonePopup from '@/components/play-now/popup/BindPhonePopup.vue';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { isBGMPlaying, BGMPlay, BGMStop } from '@/utils/bgmManager';
import {
    normalBtnSound,
    isSoundsOpen,
    defaultInit
} from '@/utils/soundsManager';
import { formatWithCommas } from '@/utils/common';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { exchangeCoin } from '@/api/game';
import { is } from 'date-fns/locale';

const item = shallowRef([
    {
        content: defineAsyncComponent(
            () => import('@/components/play-now/mine/Mine.vue')
        ),
        title: ['個人中心', '遊戲紀錄', '儲值紀錄'],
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
const { getAvatar } = useAvatar();
const showPopup = ref(false);
const currentTitle = ref(null);
const currentTitleText = ref(null);
const setReturnable = ref(false);

const currentContent = shallowRef(null);
const currentPageData = ref(null);
const pageStack = ref([]); // 用來追蹤 PopupBox 的頁面堆疊

const isShowFortuneGoldPopup = ref(false);
const isShowBindPhonePopup = ref(false);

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

const refreshCoin = async () => {
    try {
        const refreshBtn = document.querySelector('.btn-reflash img');
        if (refreshBtn.classList.contains('rotate-animation')) {
            return;
        }
        if (refreshBtn) {
            refreshBtn.classList.add('rotate-animation');
        }

        const result = await exchangeCoin();

        const { data } = result.data;

        useUserInfoStore().setOfficialProfile(data);
        // 延遲移除動畫
        setTimeout(() => {
            if (refreshBtn) {
                refreshBtn.classList.remove('rotate-animation');
            }
        }, 1000);
    } catch (err) {
        console.error(err);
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

// Toast 相關狀態
const showRefreshTip = ref(false);

// 顯示刷新提示的函數
const showRefreshToast = () => {
    showRefreshTip.value = true;
    setTimeout(() => {
        showRefreshTip.value = false;
    }, 3000); // 顯示 3 秒
};

const checkBindPhoneReminder = () => {
    // 如果已經綁定過手機，則不顯示
    if (!isUnboundPhone.value) {
        return;
    }

    const reminderData = JSON.parse(localStorage.getItem('bindPhoneReminder'));
    if (!reminderData) {
        isShowBindPhonePopup.value = true;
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
        isShowBindPhonePopup.value = true;
        return;
    }
};

onMounted(async () => {
    defaultInit(); // 初始化音效設定
    handleBGMPlayingDefault();

    setTimeout(() => {
        showRefreshToast();
    }, 1000);

    await refreshCoin();
    nextTick(() => {
        checkBindPhoneReminder();
        emit('componentLoaded');
    });
});

onActivated(() => {
    showRefreshToast();
});
</script>

<template>
    <header
        class="lobby-header w-full max-w-450 h-[56px] p-2 flex justify-between items-center flex-row fixed top-0 z-20 bg-[#940c0c]"
    >
        <!-- LEFT AREA: 用戶頭像 & 用戶名稱 & VIP等級-->
        <div class="flex justify-start items-center flex-row text-[#fff8e4]">
            <div
                class="user-img w-[40px] h-[40px] relative rounded-full border-2 boder-solid border-[#F4B63F] mt-0 mx-[4px] cursor-pointer"
                @click="openMyProfile"
            >
                <img
                    :src="getAvatar(officialProfile.seqUserId)"
                    alt=""
                    class="w-full h-full rounded-full"
                />
            </div>
            <div class="m-0 p-0 text-left ml-[2px]">
                <div
                    class="text-[14px] font-extrabold mt-[2px] h-[18px] font-stretch-90"
                >
                    {{ officialProfile.nickName }}
                </div>

                <button
                    class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px]"
                    type="button"
                    @click="openVIP"
                >
                    VIP{{ officialProfile.vip }}
                </button>
            </div>
        </div>

        <!-- RIGHT AREA: 用戶寶幣 & 設定 -->
        <div class="flex justify-end items-center flex-row text-[#fff8e4]">
            <div class="flex flex-col w-fit cursor-pointer relative">
                <div
                    class="user-money h-5 bg-[rgba(69,34,1,0.16)] rounded-full flex items-center pl-[24px] pr-[12px] relative w-full"
                    @click="openTopup"
                >
                    <div
                        class="icon-money w-[16px] h-[16px] absolute left-[4px]"
                    >
                        <img
                            src="@/assets/images/play-now/icon-coin-01.png"
                            alt=""
                        />
                    </div>
                    <div class="money01 min-w-0 truncate">
                        {{ formatWithCommas(officialProfile.amountPay) }}
                    </div>
                </div>
                <div
                    class="user-money h-5 flex items-center pl-[24px] pr-[12px] relative w-full"
                >
                    <div class="flex items-center" @click="openTopup">
                        <div
                            class="icon-money w-[16px] h-[16px] absolute left-[4px]"
                        >
                            <img
                                src="@/assets/images/play-now/icon-coin-02.png"
                                alt=""
                            />
                        </div>
                        <div class="money02 min-w-0 truncate">
                            {{ formatWithCommas(officialProfile.amountFree) }}
                        </div>
                    </div>
                    <div v-if="officialProfile.isFortuneGold" class="w-full">
                        <div
                            class="will-change-transform absolute -top-6 -left-24 z-10"
                        >
                            <img
                                src="@/assets/images/play-now/lucky-notice.png"
                                class="w-20 cursor-pointer animate__animated animate__pulse animate__infinite"
                                alt=""
                                @click="isShowFortuneGoldPopup = true"
                            />
                        </div>
                        <div
                            class="will-change-transform absolute -left-12 -bottom-8 z-10 w-48 gap-x-1 cursor-pointer flex flex-nowrap items-center bg-gray-800 rounded-lg p-0.5 animate__animated animate__pulse animate__infinite"
                            @click="isShowFortuneGoldPopup = true"
                        >
                            <img
                                src="@/assets/images/play-now/icon-attention.png"
                                class="w-5"
                                alt=""
                            />
                            <p class="text-white text-xs">
                                您有發財金，立即點擊領取！
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div
                class="btn-reflash w-[20px] h-[20px] ml-[12px] cursor-pointer"
                @click="refreshCoin"
            >
                <img
                    src="@/assets/images/play-now/icon-refresh.png"
                    alt=""
                    class="w-full h-full pointer-events-none align-middle"
                />
            </div>
            <div
                class="btn-setting w-[20px] h-[20px] my-0 mr-[4px] ml-[12px] cursor-pointer"
                @click="openSetting"
            >
                <img
                    src="@/assets/images/play-now/icon-lobby-gear.png"
                    alt=""
                    class="w-full h-full pointer-events-none align-middle"
                />
            </div>
        </div>
    </header>

    <!-- Refresh Tip Toast -->
    <Transition name="fade">
        <div
            v-if="showRefreshTip"
            class="absolute max-w-[430px] w-full right-4 top-12 z-20 mt-2 mx-auto mr-3 cursor-pointer"
            @click="refreshCoin"
        >
            <div
                class="tip-content bg-black/80 text-white px-4 py-2 rounded-full text-sm flex items-center shadow-lg mr-0 ml-auto w-fit"
            >
                <div class="flex items-center space-x-1">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4 text-yellow-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fill-rule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clip-rule="evenodd"
                        />
                    </svg>
                    <span>點擊刷新寶幣</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4 text-yellow-500 animate-bounce"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                        />
                    </svg>
                </div>
            </div>
        </div>
    </Transition>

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

    <!-- 發財金 -->
    <FortuneGoldPopup v-model="isShowFortuneGoldPopup" />
    <!-- 綁定手機 -->
    <BindPhonePopup v-model="isShowBindPhonePopup" @open-mine="openMyProfile" />
</template>

<style scoped>
.lobby-header {
    background-image: linear-gradient(to bottom, #431515, #43151500),
        linear-gradient(to bottom, rgba(69, 34, 1, 0.48), rgba(69, 34, 1, 0));
    transform: translateZ(0);

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1.5px;
        background-color: #ffd67f;
    }
}

.user-level {
    background-image: linear-gradient(to bottom, #fbc323, #fde397);
    text-shadow: 1px 1px 0 #fff8e4;
}

.money01 {
    background-image: linear-gradient(to top, #fbc323, #ffffff);
    background-clip: text;
    color: transparent;
    text-align: left;
}

.money02 {
    background-image: linear-gradient(to top, #64ff50, #ffffff);
    background-clip: text;
    color: transparent;
}

.btn-reflash img.rotate-animation {
    animation: rotate 1s linear;
    transform-origin: center;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(-360deg);
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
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
