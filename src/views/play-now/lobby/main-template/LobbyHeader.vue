<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    watch,
    provide,
    nextTick
} from 'vue';
import iconSetting from '@/assets/images/play-now/icon-setting.svg';
import iconMoney from '@/assets/images/play-now/icon-coin-01.png';
import iconMoney02 from '@/assets/images/play-now/icon-coin-02.png';
import refresh from '@/assets/images/play-now/icon-refresh.png';
import gear from '@/assets/images/play-now/icon-lobby-gear.png';
import PopupBox from '@/components/feedback/PopupBox';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair';
import { RefreshCcw } from 'lucide-vue-next';
import { myVip } from '@/api/member/myVip';
import { useNickname } from '@/vue-hooks/useNickname';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useCoinStore } from '@/stores/useCoinStore';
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

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('banner', emit);

const authStore = useAuthStore();
const token = authStore.token;

const money = ref('');
const fortuneMoney = ref('');
const vipLevel = ref(0);
const { nickname } = useNickname();
const { avatar } = useAvatar();

// ====================
// 顯示用戶資訊：金幣 & VIP等級 & 暱稱
// ====================
const getMyMoney = async () => {
    try {
        const response = await myMoney(token);
        // console.log('myMoney API Response: ', response);

        if (response.status === 'ok') {
            money.value = response.data.money;
            fortuneMoney.value = response.data.fortuneMoney;
            console.log('money -> ', money.value);
        }
    } catch (error) {
        console.log('test', error);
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
        console.log('mamberMe API Response: ', response);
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
    await getMyMoney();
    await getMyVipLevel();
    await getMyNickname();
};

onMounted(async () => {
    await loadData();
    nextTick(() => {
        emit('componentLoaded');
    });
});

// 更新金幣數值
const refreshMoney = () => {
    getMyMoney();
};

// =======================================
// 點擊頭像: 顯示彈窗, 個人中心的分頁、標題、內容
// 點擊設定: 顯示彈窗，設定的標題、內容
// =======================================
const item = shallowRef([
    {
        content: defineAsyncComponent(() => import('../nav-views/Mine.vue')),
        title: ['個人中心', '遊戲紀錄'],
        defaultActiveIndex: 0
    }
]);

const currentTitle = ref(null);
const currentContent = shallowRef(null);
const showMyProfile = ref(false);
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
    currentTitle.value = '設定';
    currentContent.value = defineAsyncComponent(
        () => import('../components/Setting.vue')
    );
    showSetting.value = true;
};

const openPopupMidair = (title, content) => {
    currentTitle.value = title;
    currentContent.value = content;
    showSetting.value = true;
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

onMounted(() => {
    defaultInit(); // 初始化音效設定
    handleBGMPlayingDefault();
});
</script>

<template>
    <header
        class="lobby-header max-w-[430px] w-full h-[56px] px-[8px] py-[8px] flex justify-between items-center flex-row fixed top-0 z-50 bg-[#940c0c]"
    >
        <!-- LEFT AREA: 用戶頭像 & 用戶名稱 & VIP等級-->
        <div class="flex justify-start items-center flex-row text-[#fff8e4]">
            <div
                class="user-img w-[40px] h-[40px] relative rounded-full border-2 boder-solid border-[#F4B63F] mt-0 mx-[4px]"
                @click="openMyProfile"
            >
                <img :src="avatar" alt="" class="w-full h-full rounded-full" />
                <div
                    class="w-[10px] h-[10px] rounded-full bg-[#fb5723] absolute top-0 left-0 mt-[-2px] ml-[-2px] border border-solid border-[#fff8e4]"
                ></div>
            </div>
            <div class="m-0 p-0 text-left ml-[2px]">
                <div
                    class="text-[14px] font-extrabold mt-[2px] h-[18px] font-stretch-90"
                >
                    {{ nickname }}
                </div>
                <span
                    class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px]"
                >
                    VIP{{ vipLevel }}
                </span>
            </div>
        </div>

        <!-- RIGHT AREA: 用戶金幣 & 設定 -->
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
                        {{ money }}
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
                        {{ fortuneMoney }}
                    </div>
                </div>
            </div>
            <div
                class="btn-reflash w-[20px] h-[20px] ml-[12px] cursor-pointer"
                @click="refreshMoney"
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

    <PopupBox
        :isOpen="showMyProfile"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        :activeTab="activeIndex"
        @close="showMyProfile = false"
    />

    <PopupBoxMidair
        :isOpen="showSetting"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        @close="showSetting = false"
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
</style>
