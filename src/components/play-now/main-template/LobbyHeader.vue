<script setup>
import BindPhonePopup from '@/components/play-now/popup/BindPhonePopup.vue';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { BGMPlay, BGMStop, isBGMPlaying } from '@/utils/bgmManager';

import {
    defaultInit,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    nextTick,
    onMounted,
    ref,
    shallowRef,
    watch
} from 'vue';
import Wallet from './Wallet.vue';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { useFriendStore } from '@/stores/useFriendStore';

const { fetchAvatarList, getAvatar } = useAvatarStore();

const { hasNewMail } = storeToRefs(useUserInfoStore());
const { newFriendList } = storeToRefs(useFriendStore());
const { openPopup } = useDynamicPopup();
// 使用統一的 popup 管理
const popupManager = inject('popupManager');
const item = shallowRef([
    {
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/mine/Mine.vue')
            )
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

const isUnboundPhone = computed(
    () => officialProfile.value.phone === '' && officialProfile.value.vip === 0
);

function openMyProfile() {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    popupManager.openPopup(item.value[0]);
}

function openTopup() {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }

    popupManager.openPopup(item.value[1]);
}

const openSetting = () => {
    setSound(normalBtnSound, isSoundsOpen);
    popupManager.openPopup({
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/Setting.vue')
            )
        ),
        title: '設定',
        defaultActiveIndex: 0
    });
};

const openVIP = () => {
    setSound(normalBtnSound, isSoundsOpen);
    popupManager.openPopupMidair(
        'VIP',
        defineAsyncComponent(
            () => import('@/components/play-now/vip/VipInfo.vue')
        )
    );
};

const isBGMPlayingRef = ref(null);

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
        openPopup(BindPhonePopup, {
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
        openPopup(BindPhonePopup, {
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
                <NotificationDot
                    v-if="hasNewMail || newFriendList.length !== 0"
                    class="top-0 left-0"
                />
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
