<script setup>
import giftIcon from '@/assets/images/play-now/gift-code-icon.png';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import SquareBtn from '@/components/data-entry/buttons/SquareBtn.vue';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { BGMPlay, BGMStop } from '@/utils/bgmManager';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';
import { ChevronDown, ChevronRight } from 'lucide-vue-next';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import {
    defineAsyncComponent,
    onMounted,
    ref,
    watch,
    inject,
    markRaw
} from 'vue';
const popupManager = inject('popupManager');
const { navigateToPage, setReturnable } = popupManager;

const appVersion = import.meta.env.VITE_APP_VERSION;
const logoutBtnOutAnimate = ref(false);

const emit = defineEmits(['openPopupMidair', 'close']);
const { handleLogout } = useThirdPartyLogin();
const { showReminder } = useReminderPopup();
const chatStore = useChatServiceStore();
const logout = async () => {
    await showReminder('確定要登出嗎', {
        showCancel: true
    }).then(async () => {
        logoutBtnOutAnimate.value = true;
        chatStore.stop();
        emit('close');
        await handleLogout();
    });
};

const isSoundSettingsOpen = ref(false);
const isBGMOpen = ref(false);
const toggleSoundSettings = () => {
    setSound(normalBtnSound, isSoundsOpen);
    isSoundSettingsOpen.value = !isSoundSettingsOpen.value;
};

const openTermsOfService = () => {
    // 服務條款
    const url = `${import.meta.env.VITE_OFFICIAL_URL}/service?tab=Terms`;
    window.open(url, 'name=official-website');
};

const openPrivacyPolicy = () => {
    // 隱私條款
    const url = `${import.meta.env.VITE_OFFICIAL_URL}/service?tab=Privacy`;
    window.open(url, 'name=official-website');
};

const openGameRule = () => {
    // 遊戲規章
    const url = `${import.meta.env.VITE_OFFICIAL_URL}/service?tab=Rules`;
    window.open(url, 'name=official-website');
};

const openGiftCode = () => {
    setSound(normalBtnSound, isSoundsOpen);
    navigateToPage({
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/redeem/RedeemCode.vue')
            )
        ),
        title: '兌換活動碼'
    });
    setReturnable(true);
};

watch(isBGMOpen, (newVal) => {
    useLocalStorage.write('is_bgm_playing', newVal);
    setSound(normalBtnSound, isSoundsOpen);
    if (newVal) {
        // 背景音樂播放
        BGMPlay();
    } else {
        // 背景音樂停止
        BGMStop();
    }
});

watch(
    () => isSoundsOpen.value,
    () => {
        setSound(normalBtnSound, isSoundsOpen);
    }
);

onMounted(() => {
    if (localStorage.getItem('is_bgm_playing') === null) {
        const { data: defaultVal } = useLocalStorage('is_bgm_playing', true); // 默認設置為 true
        isBGMOpen.value = defaultVal.value;
    } else {
        isBGMOpen.value = useLocalStorage.read('is_bgm_playing');
    }
});
</script>

<template>
    <div
        class="setting max-w-[430px] w-full h-full min-h-[120px] text-[16px] text-center"
    >
        <!-- 兌換活動碼 -->
        <SquareBtn
            :class="'m-auto flex flex-col w-32 mb-5'"
            :btn-fn="openGiftCode"
        >
            <img :src="giftIcon" alt="gift-icon" class="w-[50px] h-[55px]" />
            <span class="text-[14px] font-bold text-[#333333]">兌換活動碼</span>
        </SquareBtn>
        <ul>
            <li class="btn-slide-toggle" @click="toggleSoundSettings">
                <div class="item-name">音效設定</div>
                <ChevronRight
                    v-if="!isSoundSettingsOpen"
                    class="text-[#B48069]"
                />
                <ChevronDown v-else class="text-[#B48069]" />
            </li>

            <!-- accordion content -->
            <ul v-show="isSoundSettingsOpen" class="slide-toggle-box">
                <li>
                    <div class="item-name">背景音樂</div>
                    <div class="switch-box">
                        <input
                            type="checkbox"
                            name="music-switch"
                            class="switch-checkbox"
                            id="music-switch"
                            v-model="isBGMOpen"
                        />
                        <label class="switch-label" for="music-switch">
                            <div class="switch-inner"></div>
                            <div class="switch-slide"></div>
                        </label>
                    </div>
                </li>
                <li>
                    <div class="item-name">背景音效</div>
                    <div class="switch-box">
                        <input
                            type="checkbox"
                            name="sound-switch"
                            class="switch-checkbox"
                            id="sound-switch"
                            v-model="isSoundsOpen"
                        />
                        <label class="switch-label" for="sound-switch">
                            <div class="switch-inner"></div>
                            <div class="switch-slide"></div>
                        </label>
                    </div>
                </li>
            </ul>

            <li class="btn-slide-toggle" @click="openTermsOfService">
                <div class="item-name">服務條款</div>
                <ChevronRight class="text-[#B48069]" />
            </li>
            <li class="btn-slide-toggle" @click="openPrivacyPolicy">
                <div class="item-name">隱私條款</div>
                <ChevronRight class="text-[#B48069]" />
            </li>
            <li class="btn-slide-toggle" @click="openGameRule">
                <div class="item-name">遊戲規章</div>
                <ChevronRight class="text-[#B48069]" />
            </li>
        </ul>
        <div class="mt-20 flex justify-between items-center">
            <Transition
                leave-active-class="animate__animated animate__bounceOut"
            >
                <GenericBtn
                    :size="`normal`"
                    :text="`登出`"
                    :color="`newBrown`"
                    :borderColor="`#f4b63f`"
                    :btnFn="logout"
                    :is-platinum-btn="true"
                />
            </Transition>
            <p class="version-info text-[#7D523D]">版本號: {{ appVersion }}</p>
        </div>
    </div>
</template>

<style scoped>
.setting {
    padding: 16px 32px;

    li {
        list-style: none;
        margin: 0;
        padding: 0;

        width: 100%;
        height: 56px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: row;

        position: relative;

        &::after {
            content: '';
            position: absolute;
            display: block;
            bottom: 0;
            width: 100%;
            height: 2px;
            background-image: linear-gradient(
                to right,
                transparent 0%,
                #af846d 50%,
                transparent 100%
            );
        }

        .btn-slide-toggle {
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            color: #452201;
            text-align: left;
        }
    }
    .item-name {
        font-size: 14px;
        font-weight: 800;
        font-stretch: 90%;
        color: #7d523d;
        text-align: left;
    }

    .slide-toggle-box {
        background-color: #e5d5cb;
        border: 1px solid #b37d66;
        margin-top: 10px;
        margin-bottom: 10px;
        border-radius: 5px;
        padding: 0 16px;

        li {
            width: 100%;
            height: 56px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-direction: row;

            &::after {
                content: '';
                position: absolute;
                display: block;
                bottom: 0;
                width: 100%;
                height: 0px;
            }
        }

        .switch-box {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
        }

        .switch-box input {
            transition: 100ms all;
            margin: 0 auto;
            display: none; /* 隱藏原生 checkbox */
            position: absolute;
        }

        .switch-box input + label {
            display: block;
            border-radius: 50px;
            width: 52px;
            height: 20px;
            position: relative;
            cursor: pointer;
            background-color: #ce3c22;
        }

        .switch-box input + label:before {
            content: '';
            transition: 100ms all;
            position: absolute;
            left: 0px;
            top: -4px;
            right: auto;
            transform: translate(0, 0);
            display: block;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background-color: #fff;
            box-shadow: 0 4px 6px 0 rgba(0, 0, 0, 0.5);
        }

        .switch-box input:checked + label {
            background-color: #09b400;
            transition: 250ms all;
        }

        .switch-box input:checked + label:before {
            transform: translateX(25px);
        }

        .switch-box label {
            margin-bottom: 0;
            display: inline-block;
            max-width: 100%;
            font-weight: bold;
        }
    }

    .version-info {
        font-size: 12px;
        text-align: right;
        margin-bottom: 0;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
    }
}
</style>
