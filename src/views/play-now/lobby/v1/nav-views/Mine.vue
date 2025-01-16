<script setup>
import { ref, watch, defineAsyncComponent, onMounted, nextTick } from 'vue';
import { memberMe } from '@/api/member/memberMe';
// Router & Methods
import { useRouter } from 'vue-router';
import { useLogout } from '@/vue-hooks/useLogout';
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';

// Components
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';

// My Profile 個人中心 '/mine/my-profile/PersonInfo';
import PersonInfo from '@/views/play-now/lobby/v1/nav-views/PersonInfo';
import AccountInfo from '@/views/play-now/lobby/nav-views/mine/my-profile/AccountInfo';
import PhoneVerify from '@/views/play-now/lobby/v1/nav-views/PhoneVerify';

// 儲值 Log 遊戲明細
import PaymentLog from '@/views/play-now/lobby/v1/nav-views/activeTab/PaymentLog';
// Game Log 遊戲明細
import GameLog from '@/views/play-now/lobby/v1/nav-views/activeTab/GameLog';

// Vue Hooks Loading
import { useLoading } from '@/vue-hooks/useLoading';
import Loading from '@/components/feedback/Loading';

import { logout } from '@/api/login/line';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

const uStore = useUserInfoStore();

const loading = ref(true);

const openPopupMidair = (title, component) => {
    emit('openPopupMidair', title, component, props);
};

defineOptions({
    inheritAttrs: false
});

// 當前選擇的 Tab
const props = defineProps({
    activeTabProp: Number,
    updateTitle: Function,
    openPopup: Function,
    navigateToPage: Function,
    setReturnable: Function
});

const activeTab = ref(props.activeTabProp);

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
        case 2:
            registerChild('paymentLog');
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

        // 加載完成，立即隱藏 Loading 動畫
        if (isLoaded.value) {
            setTimeout(() => {
                loading.value = false;
            }, 500);
        }
    }
);

// 登出並導航至登入頁
const router = useRouter();
const userLogout = async () => {
    try {
        const { token } = uStore.officialProfile;
        const params = {
            amount_free: 0,
            amount_pay: 0,
            token: token,
            trace_id: ''
        };

        const reuslt = confirm('確定要登出嗎？');
        if (reuslt) {
            await logout(params);
            uStore.userLogout();
            router.push('/play-now');
        }
    } catch (err) {
        console.error(err);
    }
};

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 初始預設 My Profile 的所有組件都加載完成
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

onMounted(async () => {
    register(props.activeTabProp);
});
</script>

<template>
    <div class="max-w-[430px] px-[30px] content-wrapper">
        <!-- v1個人中心 -->
        <!-- <div v-if="!showKyc && !showResetPwd"> -->
        <div>
            <div v-if="activeTab === 0">
                <PersonInfo
                    @componentLoaded="setChildLoaded('personInfo')"
                    @openPopupMidair="openPopupMidair"
                />
                <!-- <AccountInfo @componentLoaded="setChildLoaded('accountInfo')" /> -->
                <!-- 綁定手機號 -->
                <PhoneVerify
                    v-if="uStore.officialProfile.vip === 0"
                    @componentLoaded="setChildLoaded('phoneVerify')"
                />

                <!-- 登入及刪除 -->
                <div
                    class="flex justify-center items-center flex-row mt-6 gap-6"
                >
                    <div>
                        <GenericBtn
                            :size="`small`"
                            :text="`登出`"
                            :color="`goldBorderPurple`"
                            :borderColor="`#f4b63f`"
                            :btnFn="userLogout"
                        />
                    </div>
                    <!-- <div>
                        <GenericBtn
                            :size="`small`"
                            :text="`刪除帳號`"
                            :color="`goldBorderPurple`"
                            :borderColor="`#f4b63f`"
                            :btnFn="userLogout"
                        />
                    </div> -->
                </div>
            </div>
        </div>

        <!-- 遊戲明細 -->
        <div v-if="activeTab === 1">
            <GameLog @componentLoaded="setChildLoaded('gameLog')" />
        </div>
        <div v-if="activeTab === 2">
            <PaymentLog @componentLoaded="setChildLoaded('paymentLog')" />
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
