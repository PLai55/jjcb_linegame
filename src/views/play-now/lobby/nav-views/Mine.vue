<script setup>
import { ref, watch, defineAsyncComponent, onMounted, nextTick } from 'vue';

// Router & Methods
import { useRouter } from 'vue-router';
import { useLogout } from '@/vue-hooks/useLogout';
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';

// Components
import SquareBtn from '@/components/data-entry/buttons/SquareBtn';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';

// My Profile 個人中心
import PersonInfo from './mine/my-profile/PersonInfo';
import AccountInfo from './mine/my-profile/AccountInfo';

// Game Limit & Rebate 限紅退水
import GameLimit from './mine/game-limit-rebate/GameLimit';
import GameRebate from './mine/game-limit-rebate/GameRebate';

// Game Log 遊戲明細
import GameLog from './mine/game-log/GameLog';

// Vue Hooks Loading
import { useLoading } from '@/vue-hooks/useLoading';
import Loading from '@/components/feedback/Loading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

const loading = ref(true);

// 當前選擇的 Tab
const props = defineProps({
    activeTabProp: Number,
    updateTitle: Function
});

const activeTab = ref(props.activeTabProp);
const showKyc = ref(false);
const showResetPwd = ref(false);

const register = (tabNumber) => {
    switch (tabNumber) {
        case 0:
            registerChild('personInfo');
            registerChild('accountInfo');
            break;
        case 1:
            registerChild('gameLimit');
            registerChild('gameRebate');
            break;
        case 2:
            registerChild('gameLog');
            break;
        default:
            registerChild('personInfo');
            registerChild('accountInfo');
    }
};

watch(
    () => props.activeTabProp,
    (newVal) => {
        // 播放按鈕音效
        if (isSoundsOpen.value) {
            subMenuBtnSound.currentTime = 0;
            subMenuBtnSound.play();
        }

        // 切換頁籤時，一律先顯示 Loading 動畫
        loading.value = true;
        // 根據 tab 註冊
        register(newVal);

        activeTab.value = newVal;

        // 當 activeTab 切換到 限紅退水 or 遊戲明細，kyc 與 resetPwd 設為 false
        if (newVal !== 0) {
            showKyc.value = false;
            showResetPwd.value = false;
        }

        // 加載完成，立即隱藏 Loading 動畫
        if (isLoaded.value) {
            setTimeout(() => {
                loading.value = false;
            }, 700);
        }
    }
);

const kyc = () => {
    showKyc.value = true;
    showResetPwd.value = false;
    props.updateTitle('實名驗證');
};

const resetPwd = () => {
    showResetPwd.value = true;
    showKyc.value = false;
    props.updateTitle('修改密碼');
};

const KycComponent = defineAsyncComponent(
    () => import('./mine/my-profile/Kyc.vue')
);
const ResetPwdComponent = defineAsyncComponent(
    () => import('./mine/my-profile/ResetPwd.vue')
);

// 登出並導航至登入頁
const router = useRouter();
const logout = async () => {
    await useLogout();
    router.push('/play-now/login');
};

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 初始預設 My Profile 的所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

onMounted(() => {
    register(props.activeTabProp);
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full pt-[24px] pb-[130px] px-[16px] content-wrapper"
    >
        <!-- 個人中心 -->
        <div v-if="!showKyc && !showResetPwd">
            <div v-if="activeTab === 0">
                <PersonInfo @componentLoaded="setChildLoaded('personInfo')" />
                <AccountInfo @componentLoaded="setChildLoaded('accountInfo')" />

                <!-- 雙按鈕: 實名認證/修改密碼 -->
                <div
                    class="flex justify-center items-center flex-row mt-[24px]"
                >
                    <SquareBtn :text="`實名認證`" :btnFn="kyc" />
                    <SquareBtn
                        :text="`修改密碼`"
                        :btnFn="resetPwd"
                        class="ml-[12px]"
                    />
                </div>

                <!-- 登出按鈕 -->
                <div class="mt-[42px]">
                    <GenericBtn
                        :size="`medium`"
                        :text="`退出登錄`"
                        :color="`orange`"
                        :btnFn="logout"
                    />
                </div>
            </div>
        </div>

        <!-- 實名認證 -->
        <KycComponent v-if="showKyc" />

        <!-- 修改密碼 -->
        <ResetPwdComponent v-if="showResetPwd" />

        <!-- 限紅退水 -->
        <div v-if="activeTab === 1" class="limited-bonus content">
            <GameLimit @componentLoaded="setChildLoaded('gameLimit')" />
            <GameRebate @componentLoaded="setChildLoaded('gameRebate')" />
        </div>

        <!-- 遊戲明細 -->
        <div v-if="activeTab === 2">
            <GameLog @componentLoaded="setChildLoaded('gameLog')" />
        </div>
    </div>

    <Loading v-if="loading" />
</template>

<style scoped>
.content-wrapper {
    overflow-y: auto;
    scrollbar-width: none;
    background-image: url('@/assets/images/play-now/my-profile-bg.png');
    background-size: 100% auto;
    background-repeat: no-repeat;
    background-position: center bottom;
}
</style>
