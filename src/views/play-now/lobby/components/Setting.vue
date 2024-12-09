<script setup>
import { ref, watch, onMounted, onUnmounted, inject } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronRight, ChevronDown } from 'lucide-vue-next';
import { useLogout } from '@/vue-hooks/useLogout';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import { BGMPlay, BGMStop } from '@/utils/bgmManager';
import { isSoundsOpen } from '@/utils/soundsManager';

const logoutBtnOutAnimate = ref(false);

// 登出並導航至登入頁
const router = useRouter();
const logout = async () => {
    // 觸發動畫
    logoutBtnOutAnimate.value = true;

    setTimeout(async () => {
        await useLogout();
        router.push('/play-now/login');
    }, 300);
};

const isSoundSettingsOpen = ref(false);
const toggleSoundSettings = () => {
    isSoundSettingsOpen.value = !isSoundSettingsOpen.value;
};

const openTermsOfService = () => {
    const url = '/terms-of-service';
    window.open(url, '_blank');
};

const openPrivacyPolicy = () => {
    const url = '/privacy-policy';
    window.open(url, '_blank');
};

const openGameRule = () => {
    const url = '/game-rule';
    window.open(url, '_blank');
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
        class="setting max-w-[430px] w-full h-full min-h-[120px] text-[14px] text-center"
    >
        <ul>
            <li class="btn-slide-toggle" @click="toggleSoundSettings">
                <div class="item-name">音效設定</div>
                <ChevronRight
                    v-if="!isSoundSettingsOpen"
                    class="text-[#F4B63F]"
                />
                <ChevronDown v-else class="text-[#F4B63F]" />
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
                <ChevronRight class="text-[#F4B63F]" />
            </li>
            <li class="btn-slide-toggle" @click="openPrivacyPolicy">
                <div class="item-name">隱私條款</div>
                <ChevronRight class="text-[#F4B63F]" />
            </li>
            <li class="btn-slide-toggle" @click="openGameRule">
                <div class="item-name">遊戲規章</div>
                <ChevronRight class="text-[#F4B63F]" />
            </li>
        </ul>
        <Transition leave-active-class="animate__animated animate__bounceOut">
            <div v-show="!logoutBtnOutAnimate" class="logout-box">
                <button type="button" class="btn-logout" @click="logout">
                    登出
                </button>
            </div>
        </Transition>
        <p class="version-info">版本號: v1.00</p>
    </div>
</template>

<style scoped>
.setting {
    padding: 32px;

    li {
        list-style: none;
        margin: 0;
        padding: 0;

        width: 100%;
        height: 56px;
        border-bottom: 1px solid rgba(205, 194, 162, 0.48);
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: row;

        .btn-slide-toggle {
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            color: #452201;
            text-shadow: 1px 1px 0 #fff8e4;
            text-align: left;
        }
    }

    .slide-toggle-box {
        background-color: rgba(51, 89, 242, 0.08);
        padding: 0 16px;
        margin-bottom: 0;

        li {
            width: 100%;
            height: 56px;
            border-bottom: 1px solid rgba(205, 194, 162, 0.48);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-direction: row;
        }

        .item-name {
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            color: #452201;
            text-shadow: 1px 1px 0 #fff8e4;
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
            background-color: rgba(205, 194, 162, 0.48);
            width: 52px;
            height: 32px;
            position: relative;
            cursor: pointer;
        }

        .switch-box input + label:before {
            content: '';
            transition: 100ms all;
            position: absolute;
            left: 2px;
            top: 2px;
            bottom: 2px;
            right: auto;
            transform: translate(0, 0);
            display: block;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background-color: #fafafa;
            box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);
        }

        .switch-box input:checked + label {
            background-color: #f4b63f;
            box-shadow: inset 0 0 0 15px #f4b63f;
            transition: 250ms all;
        }

        .switch-box input:checked + label:before {
            transform: translateX(20px);
        }

        .switch-box label {
            margin-bottom: 0;
            display: inline-block;
            max-width: 100%;
            font-weight: bold;
        }
    }

    .logout-box {
        width: 38%;
        display: inline-flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;
        margin: 16px 0 0 0;

        .btn-logout {
            min-width: 72px;
            min-height: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
            background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
            box-shadow:
                0 8px 16px 0 rgba(69, 34, 1, 0.32),
                inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
                inset 0 2px 1px 0 #fafafa;
            text-shadow: 1px 1px 0 #fff8e4;
            color: #452201;
            border-radius: 24px;
            font-size: 12px;
            color: #452201;
            text-shadow: 1px 1px 0 #fff8e4;
            font-weight: 800;
            font-stretch: 90%;
            padding: 0 8px;
        }
    }

    .version-info {
        width: 60%;
        font-size: 12px;
        color: #452201;
        text-shadow: 1px 1px 0 #fff8e4;
        text-align: right;
        margin-bottom: 0;
        padding: 16px 0;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
    }
}
</style>
