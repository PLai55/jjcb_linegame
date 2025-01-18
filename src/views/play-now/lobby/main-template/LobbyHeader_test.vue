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
    reactive
} from 'vue';
import iconMoney from '@/assets/images/play-now/icon-coin-01.png';
import iconMoney02 from '@/assets/images/play-now/icon-coin-02.png';
import refresh from '@/assets/images/play-now/icon-refresh.png';
import gear from '@/assets/images/play-now/icon-lobby-gear.png';
import PopupBox from '@/components/feedback/PopupBox';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import { myVip } from '@/api/member/myVip';
import { useNickname } from '@/vue-hooks/useNickname';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useAuthStore } from '@/stores/useAuthStore';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { isBGMPlaying, BGMPlay, BGMStop } from '@/utils/bgmManager';
import {
    normalBtnSound,
    isSoundsOpen,
    defaultInit
} from '@/utils/soundsManager';
import { useLoading } from '@/vue-hooks/useLoading';
import { myMoney } from '@/api/member/wallet/myMoney';
import { memberMe } from '@/api/member/memberMe';
import { requestGameMoneyBack } from '@/api/member/wallet/requestGameMoneyBack';
import { useMyCoins } from '@/vue-hooks/useMyCoins';

import * as api from '@/api/v1/member/member';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const emit = defineEmits(['componentLoaded']);

const authStore = useAuthStore();
const token = authStore.token;

const { money, fortuneMoney, updateCoins } = useMyCoins();

const vipLevel = ref(0);
const { nickname } = useNickname();
const { avatar } = useAvatar();
const coinUpdateReminder = ref(null);

// ====================
// 顯示用戶資訊：寶幣 & VIP等級 & 暱稱
// ====================
// const getMoneyValue = async () => {
//     try {
//         const response = await myMoney(token);
//         // console.log('myMoney API Response: ', response);

//         if (response.status === 'ok') {
//             money.value = response.data.money;
//             fortuneMoney.value = response.data.fortuneMoney;
//             // console.log('money -> ', money.value);
//         }
//     } catch (error) {
//         console.error('Fetching API Error: ', error);
//     }
// };

// const getMoneyBackFirst = async () => {
//     try {
//         await requestGameMoneyBack(token);
//     } catch (error) {
//         console.error('Fetching API Error: ', error);
//     }
// };

// const getMyMoney = async () => {
//     try {
//         const refreshBtn = document.querySelector('.btn-reflash img');
//         if (refreshBtn) {
//             refreshBtn.classList.add('rotate-animation');
//         }

//         await updateCoins(); // 更新金幣(在 hooks 內 Fetch API)

//         setTimeout(() => {
//             if (refreshBtn) {
//                 refreshBtn.classList.remove('rotate-animation');
//             }
//         }, 1000);
//     } catch (error) {
//         console.error('更新金幣失敗:', error);
//     }
// };

const refreshInfomation = async () => {
    try {
        // 加入旋轉動畫
        const refreshBtn = document.querySelector('.btn-reflash img');
        if (refreshBtn) {
            refreshBtn.classList.add('rotate-animation');
        }

        const { updateUserInformation } = useUserInfoStore();
        await updateUserInformation();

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

const refreshMoney = async () => {
    try {
        // 加入旋轉動畫
        const refreshBtn = document.querySelector('.btn-reflash img');
        if (refreshBtn) {
            refreshBtn.classList.add('rotate-animation');
        }

        await updateCoins();

        // 延遲移除動畫
        setTimeout(() => {
            if (refreshBtn) {
                refreshBtn.classList.remove('rotate-animation');
            }
        }, 1000);
    } catch (error) {
        console.error('刷新金幣失敗:', error);
    }
};

const getMyVipLevel = async () => {
    try {
        const response = await myVip(token);
        // console.log('myVip API Response: ', response);

        if (response.status === 'ok') {
            vipLevel.value = response.data.level;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const getMyNickname = async () => {
    try {
        const response = await memberMe(token);
        // console.log('mamberMe API Response: ', response);
        if (response.status === 'ok') {
            nickname.value = response.data.name;
            if (response.data.name === '') {
                nickname.value = '我沒暱稱';
            }
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const loadData = async () => {
    // await updateCoins();
    // await getMyVipLevel();
    // await getMyNickname();
};

const userInfo = reactive({
    vip: null,
    uid: null,
    nickName: '',
    amountPay: null,
    amountFree: null
});

const getUserInfo = async () => {
    try {
        const result = await api.information();

        const { data } = result.data;
        if (data) {
            userInfo.nickName = data.nickname;
            userInfo.vip = data.vip;
            userInfo.amountPay = data.amount_pay;
            userInfo.amountFree = data.amount_free;
        }
    } catch (err) {
        console.error(err);
    }
};

onMounted(async () => {
    // await loadData();
    await getUserInfo();
    nextTick(() => {
        emit('componentLoaded');
    });
});

watch(
    [money, fortuneMoney],
    ([newMoney, newFortune], [oldMoney, oldFortune]) => {
        console.log('Header 金額更新:', {
            money: { old: oldMoney, new: newMoney },
            fortune: { old: oldFortune, new: newFortune }
        });
    }
);

// =======================================
// 點擊頭像: 顯示彈窗, 個人中心的分頁、標題、內容
// 點擊設定: 顯示彈窗，設定的標題、內容
// =======================================
const item = shallowRef([
    {
        content: defineAsyncComponent(() => import('../v1/nav-views/Mine.vue')),
        title: ['個人中心', '遊戲紀錄', '儲值紀錄'],
        defaultActiveIndex: 0
    }
]);

const currentTitle = ref(null);
const currentContent = shallowRef(null);
const showMyProfile = ref(false);

const midairCurrentTitle = ref(null);
const midairCurrentContent = shallowRef(null);
const showPopupMidair = ref(false);

const showSetting = ref(false);
const activeIndex = ref(0);

function openMyProfile() {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    currentTitle.value = item.value[0].title;
    currentContent.value = item.value[0].content;

    if (Array.isArray(item.title) && item.defaultActiveIndex !== undefined) {
        activeIndex.value = item.defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showMyProfile.value = true;
}

const openSetting = () => {
    midairCurrentTitle.value = '設定';
    midairCurrentContent.value = defineAsyncComponent(
        () => import('@/views/play-now/lobby/v1/nav-views/Setting.vue')
    );
    showPopupMidair.value = true;
};

const openPopupMidair = (title, content) => {
    midairCurrentTitle.value = title;
    midairCurrentContent.value = content;
    showPopupMidair.value = true;
};

const isBGMPlayingRef = ref(null);

// 提供背景音樂狀態給子組件
provide('isBGMPlaying', isBGMPlayingRef);

// 處理背景音樂的初始狀態
const handleBGMPlayingDefault = () => {
    if (localStorage.getItem('is_bgm_playing') === null) {
        const { data: defaultVal } = useLocalStorage('is_bgm_playing', true); // 默認設置為 true
        isBGMPlayingRef.value = defaultVal.value;
        // console.log(
        //     'localStorage 沒有值，視同第一次登入，替用戶預設開啟背景音樂: ',
        //     isBGMPlayingRef.value
        // );
    } else {
        isBGMPlayingRef.value = useLocalStorage.read('is_bgm_playing');
        // console.log(
        //     'localStorage 有值 is_bgm_playing: ',
        //     isBGMPlayingRef.value
        // );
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

// Toast 相關狀態
const showRefreshTip = ref(false);

// 顯示刷新提示的函數
const showRefreshToast = () => {
    showRefreshTip.value = true;
    setTimeout(() => {
        showRefreshTip.value = false;
    }, 3000); // 顯示 3 秒
};

onMounted(() => {
    defaultInit(); // 初始化音效設定
    handleBGMPlayingDefault();

    setTimeout(() => {
        showRefreshToast();
    }, 1000);

    // 設定定時提醒更新寶幣
    coinUpdateReminder.value = setInterval(
        () => {
            showRefreshToast();
        },
        10 * 60 * 1000
    );
});

onUnmounted(() => {
    if (coinUpdateReminder.value) {
        clearInterval(coinUpdateReminder.value);
    }
});

onActivated(() => {
    showRefreshToast();
});
</script>

<template>
    <header
        class="lobby-header max-w-[430px] w-full h-[56px] px-[8px] py-[8px] flex justify-between items-center flex-row fixed top-0 z-50 bg-[#940c0c]"
    >
        <!-- LEFT AREA: 用戶頭像 & 用戶名稱 & VIP等級-->
        <div class="flex justify-start items-center flex-row text-[#fff8e4]">
            <div
                class="user-img w-[40px] h-[40px] relative rounded-full border-2 boder-solid border-[#F4B63F] mt-0 mx-[4px] cursor-pointer"
                @click="openMyProfile"
            >
                <img :src="avatar" alt="" class="w-full h-full rounded-full" />
                <!-- 
                <div
                    class="w-[10px] h-[10px] rounded-full bg-[#fb5723] absolute top-0 left-0 mt-[-2px] ml-[-2px] border border-solid border-[#fff8e4]"
                ></div>
                -->
            </div>
            <div class="m-0 p-0 text-left ml-[2px]">
                <div
                    class="text-[14px] font-extrabold mt-[2px] h-[18px] font-stretch-90"
                >
                    {{ userInfo.nickName }}
                </div>
                <span
                    class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px]"
                >
                    VIP{{ userInfo.vip }}
                </span>
            </div>
        </div>

        <!-- RIGHT AREA: 用戶寶幣 & 設定 -->
        <div class="flex justify-end items-center flex-row text-[#fff8e4]">
            <div class="flex flex-col w-fit">
                <!-- 添加 w-fit -->
                <!-- money 01 (Gold) -->
                <div
                    class="user-money h-5 bg-[rgba(69,34,1,0.16)] rounded-full flex items-center pl-[24px] pr-[12px] relative w-full"
                >
                    <div
                        class="icon-money w-[16px] h-[16px] absolute left-[4px]"
                    >
                        <img :src="iconMoney" alt="" />
                    </div>
                    <div class="money01 min-w-0 truncate">
                        <!-- 修改這裡 -->
                        {{ userInfo.amountPay }}
                    </div>
                </div>
                <!-- money 02 (Green) -->
                <div
                    class="user-money h-5 flex items-center pl-[24px] pr-[12px] relative w-full"
                >
                    <div
                        class="icon-money w-[16px] h-[16px] absolute left-[4px]"
                    >
                        <img :src="iconMoney02" alt="" />
                    </div>
                    <div class="money02 min-w-0 truncate">
                        <!-- 修改這裡 -->
                        {{ userInfo.amountFree }}
                    </div>
                </div>
            </div>
            <div
                class="btn-reflash w-[20px] h-[20px] ml-[12px] cursor-pointer"
                @click="refreshInfomation"
            >
                <img
                    :src="refresh"
                    alt=""
                    class="w-full h-full pointer-events-none align-middle"
                />
            </div>
            <div
                class="btn-setting w-[20px] h-[20px] my-0 mr-[4px] ml-[12px] cursor-pointer"
                @click="openSetting"
            >
                <img
                    :src="gear"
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
            class="refresh-tip-toast absolute max-w-[430px] w-full right-4 z-50 mt-2 mx-auto mr-3"
            style="top: 52px"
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
        :isOpen="showMyProfile"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        :activeTab="activeIndex"
        @close="showMyProfile = false"
        @openPopupMidair="openPopupMidair"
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
        transform: rotate(360deg);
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

.refresh-tip-toast {
    pointer-events: none;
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
