<script setup>
import { onMounted, ref, watch } from 'vue';
// Router & Methods
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';

// Components
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';

// My Profile 個人中心 '/mine/my-profile/PersonInfo';
import PersonInfo from '@/components/play-now/mine/PersonInfo.vue';
import PhoneVerify from '@/components/play-now/mine/PhoneVerify';

// 儲值 Log 遊戲明細
import PaymentLog from '@/components/play-now/mine/PaymentLog';
// Game Log 遊戲明細
import GameLog from '@/components/play-now/mine/GameLog';

// Vue Hooks Loading
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/composables/useLoading';

import { logout } from '@/api/account';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

const uStore = useUserInfoStore();
const { userLogout, officialProfile } = useUserInfoStore();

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

const handleLogout = async () => {
    showLoading();
    try {
        const resp = await logout({
            amount_free: officialProfile.amountFree,
            amount_pay: officialProfile.amountPay,
            token: officialProfile.token,
            trace_id: ''
        });

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            userLogout();
            router.push('/play-now');
        }
    } catch (err) {
        console.err(err);
    } finally {
        hideLoading();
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
        <div>
            <div v-if="activeTab === 0">
                <PersonInfo
                    @componentLoaded="setChildLoaded('personInfo')"
                    @openPopupMidair="openPopupMidair"
                />
                <!-- 綁定手機號 -->
                <PhoneVerify @componentLoaded="setChildLoaded('phoneVerify')" />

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
                            :btnFn="handleLogout"
                        />
                    </div>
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
