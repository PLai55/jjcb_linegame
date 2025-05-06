<script setup>
import { logout } from '@/api/account';
import giftIcon from '@/assets/images/play-now/gift-icon.webp';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import SquareBtn from '@/components/data-entry/buttons/SquareBtn.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { BGMPlay, BGMStop } from '@/utils/bgmManager';
import { isSoundsOpen } from '@/utils/soundsManager';
import { ChevronDown, ChevronRight } from 'lucide-vue-next';
import { defineAsyncComponent, inject, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { showReminder } from './popup/popupService';

const appVersion = import.meta.env.VITE_APP_VERSION;

const logoutBtnOutAnimate = ref(false);

const emit = defineEmits(['openPopupMidair']);
const uStore = useUserInfoStore();
const router = useRouter();

const handleLogout = async () => {
    try {
        await showReminder('確定要登出嗎', {
            showCancel: true
        }).then(async () => {
            logoutBtnOutAnimate.value = true;

            const { amountFree, amountPay, token } = uStore.officialProfile;
            const params = {
                amount_free: amountFree,
                amount_pay: amountPay,
                token: token,
                trace_id: ''
            };
            await logout(params);
            uStore.userLogout();
            router.push('/play-now/login');
        });

        if (reuslt) {
        }
    } catch (err) {
        console.error(err);
    }
};

const isSoundSettingsOpen = ref(false);
const toggleSoundSettings = () => {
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
    emit(
        'openPopupMidair',
        '兌換活動碼',
        defineAsyncComponent(
            () => import('@/components/play-now/redeem/RedeemCode.vue')
        )
    );
};

// 從祖父層組件中傳遞下來的 isBGMPlayingRef
const isBGMPlaying = inject('isBGMPlaying');

watch(isBGMPlaying, (newVal) => {
    if (newVal) {
        // 背景音樂播放
        BGMPlay();
    } else {
        // 背景音樂停止
        BGMStop();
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
            <img :src="giftIcon" alt="gift-icon" class="w-[40px] h-[40px]" />
            <span class="text-[13px]">兌換活動碼</span>
        </SquareBtn>
        <ul>
            <li class="btn-slide-toggle" @click="toggleSoundSettings">
                <div class="item-name">音效設定</div>
                <ChevronRight v-if="!isSoundSettingsOpen" class="text-[#fff]" />
                <ChevronDown v-else class="text-[#fff]" />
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
                            v-model="isBGMPlaying"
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
                <ChevronRight class="text-[#fff]" />
            </li>
            <li class="btn-slide-toggle" @click="openPrivacyPolicy">
                <div class="item-name">隱私條款</div>
                <ChevronRight class="text-[#fff]" />
            </li>
            <li class="btn-slide-toggle" @click="openGameRule">
                <div class="item-name">遊戲規章</div>
                <ChevronRight class="text-[#fff]" />
            </li>
        </ul>
        <div class="mt-20 flex justify-between items-center">
            <Transition
                leave-active-class="animate__animated animate__bounceOut"
            >
                <GenericBtn
                    size="small"
                    @click="handleLogout"
                    color="green"
                    text="登出"
                />
            </Transition>
            <p class="version-info">版本號: {{ appVersion }}</p>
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

    .slide-toggle-box {
        background-color: #d5c1e4;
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

        .item-name {
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            color: #775e80;
            text-align: left;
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
            background-color: #988aa3;
            width: 52px;
            height: 20px;
            position: relative;
            cursor: pointer;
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
            background-color: #5c4264;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
        }

        .switch-box input:checked + label {
            background-color: #988aa3;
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
        color: #fff;
        text-align: right;
        margin-bottom: 0;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
    }
}
</style>
