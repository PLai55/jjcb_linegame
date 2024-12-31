<script setup>
import { ref, watch, defineAsyncComponent, onMounted, nextTick } from 'vue';
import { memberMe } from '@/api/member/memberMe';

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
import PhoneVerify from './mine/my-profile/PhoneVerify';

// Game Limit & Rebate 限紅退水
import GameLimit from './mine/game-limit-rebate/GameLimit';
import GameRebate from './mine/game-limit-rebate/GameRebate';

// Game Log 遊戲明細
import GameLog from './mine/game-log/GameLog';

// Vue Hooks Loading
import { useLoading } from '@/vue-hooks/useLoading';
import Loading from '@/components/feedback/Loading';
import ContributionInfo from './mine/my-profile/ContributionInfo.vue';

const emit = defineEmits(['componentLoaded', 'openPopupMidair', 'emitParent']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

const loading = ref(true);

const openPopupMidair = (title, component) => {
    emit('openPopupMidair', title, component);
};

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
            registerChild('phoneVerify');
            break;
        case 1:
            registerChild('gameLog');
            break;
        default:
            registerChild('personInfo');
            registerChild('accountInfo');
            registerChild('phoneVerify');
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
    <div class="max-w-[430px] px-[30px] content-wrapper">
        <!-- 個人中心 -->
        <div v-if="!showKyc && !showResetPwd">
            <div v-if="activeTab === 0">
                <PersonInfo
                    @componentLoaded="setChildLoaded('personInfo')"
                    @openPopupMidair="openPopupMidair"
                    @openContributionInfo="
                        () => {
                            console.log('openContributionInfo');
                            emit('emitParent', 'openContributionInfo');
                        }
                    "
                />
                <AccountInfo @componentLoaded="setChildLoaded('accountInfo')" />
                <!-- 綁定手機號 -->
                <PhoneVerify @componentLoaded="setChildLoaded('phoneVerify')" />

                <!-- 登入及刪除 -->
                <div
                    class="flex justify-center items-center flex-row mt-[24px] gap-6"
                >
                    <div>
                        <GenericBtn
                            :size="`small`"
                            :text="`登出`"
                            :color="`goldBorderPurple`"
                            :borderColor="`#f4b63f`"
                            :btnFn="logout"
                        />
                    </div>
                    <div>
                        <GenericBtn
                            :size="`small`"
                            :text="`刪除帳號`"
                            :color="`goldBorderPurple`"
                            :borderColor="`#f4b63f`"
                            :btnFn="logout"
                        />
                    </div>
                </div>
            </div>
        </div>

        <!-- 實名認證 -->
        <KycComponent v-if="showKyc" />

        <!-- 修改密碼 -->
        <ResetPwdComponent v-if="showResetPwd" />

        <!-- 遊戲明細 -->
        <div v-if="activeTab === 1">
            <GameLog @componentLoaded="setChildLoaded('gameLog')" />
        </div>
    </div>

    <Loading v-if="loading" />
</template>

<style scoped>
.content-wrapper {
    overflow-y: auto;
    scrollbar-width: none;
    height: 100vh;
    padding-bottom: 100px;
}

.content-wrapper::-webkit-scrollbar {
    display: none;
}

@media screen and (max-height: 667px) {
    .content-wrapper {
        max-height: calc(100vh - 100px);
        height: 100%;
    }
}
</style>
