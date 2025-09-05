<script setup>
import { onMounted, ref, watch, nextTick } from 'vue';
// Router & Methods
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';

import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import PersonInfo from '@/components/play-now/mine/PersonInfo.vue';
import PhoneVerify from '@/components/play-now/mine/PhoneVerify';
// Vue Hooks Loading
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/composables/useLoading';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import FriendsList from '../chat/FriendsList.vue';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { useReminderPopup } from '@/composables/useReminderPopup';
import Mail from '../mail/Mail.vue';
import GameLog from './GameLog.vue';
import PaymentLog from './PaymentLog.vue';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { useReminderPopup } from '@/composables/useReminderPopup';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);
const { handleLogout } = useThirdPartyLogin();
const { showReminder } = useReminderPopup();
const { userLogout, officialProfile } = useUserInfoStore();

const loading = ref(true);
const logoutBtnOutAnimate = ref(false);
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
const { showReminder } = useReminderPopup();
const { handleLogout } = useThirdPartyLogin();
const activeTab = ref(props.activeTabProp);
const currentLog = ref(0);
const logoutBtnOutAnimate = ref(false);
const handleActivedLog = (log) => {
    let currentLogIndex = log === '儲值' ? 1 : 0;
    currentLog.value = currentLogIndex;
};

const register = (tabNumber) => {
    switch (tabNumber) {
        case 0:
            registerChild('PaymentLog');
            registerChild('accountInfo');
            registerChild('phoneVerify');
            break;
        case 1:
            registerChild('friendsList');
            break;
        case 2:
            registerChild('mail');
            break;
        case 3:
            registerChild('gameLog');
        default:
            registerChild('PaymentLog');
            registerChild('accountInfo');
            registerChild('phoneVerify');
    }
};

const logout = async () => {
    await showReminder('確定要登出嗎', {
        showCancel: true
    }).then(async () => {
        logoutBtnOutAnimate.value = true;
        await handleLogout();
    });
};

watch(
    () => props.activeTabProp,
    (newVal) => {
        // 播放按鈕音效
        if (isSoundsOpen.value) {
            subMenuBtnSound.currentTime = 0;
            subMenuBtnSound.play();
        }
        if (newVal === 0) {
            loading.value = true;
            // 加載完成，立即隱藏 Loading 動畫
            if (isLoaded.value) {
                setTimeout(() => {
                    loading.value = false;
                }, 500);
            }
        }
        // 根據 tab 註冊
        register(newVal);
        activeTab.value = newVal;
    }
);

watch(isLoaded, (newVal) => {
    if (newVal) {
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
    <div
        class="max-w-[450px] mx-auto px-[20px]"
        :class="{ 'content-wrapper': activeTab === 0 }"
    >
        <div class="h-[90%]">
            <div v-if="activeTab === 0">
                <PersonInfo
                    @componentLoaded="setChildLoaded('PersonInfo')"
                    @openPopupMidair="openPopupMidair"
                />

                <!-- 綁定手機號 -->
                <PhoneVerify @componentLoaded="setChildLoaded('phoneVerify')" />

                <!-- 登入及刪除 -->
                <div
                    class="flex justify-center items-center flex-row mt-2 gap-6"
                >
                    <div>
                        <GenericBtn
                            :size="`normal`"
                            :text="`登出`"
                            :color="`newBrown`"
                            :borderColor="`#f4b63f`"
                            :btnFn="logout"
                            :is-platinum-btn="true"
                        />
                    </div>
                </div>
            </div>
            <div v-else-if="activeTab === 1" class="relative">
                <FriendsList
                    @componentLoaded="setChildLoaded('FriendsList')"
                    @openPopupMidair="openPopupMidair"
                    :location="'myProfile'"
                    :navigateToPage="props.navigateToPage"
                    :setReturnable="props.setReturnable"
                />
            </div>
            <div v-else-if="activeTab === 2">
                <Mail @openPopupMidair="openPopupMidair" />
            </div>
            <div v-else-if="activeTab === 3" class="pt-2 log-result-info-area">
                <GameLog
                    v-if="currentLog === 0"
                    @openPopupMidair="openPopupMidair"
                    @activedLog="handleActivedLog"
                    :current-log="currentLog"
                />
                <PaymentLog
                    v-else
                    @openPopupMidair="openPopupMidair"
                    @activedLog="handleActivedLog"
                    :current-log="currentLog"
                />
            </div>
        </div>
    </div>

    <Loading v-if="loading" />
</template>

<style scoped>
.content-wrapper {
    max-height: calc(100vh - 170px);
    overflow: auto;
    max-height: calc(100vh - 200px);
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
</style>
