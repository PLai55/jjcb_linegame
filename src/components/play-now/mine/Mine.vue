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
import { logout } from '@/api/account';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import FriendsList from '../chat/FriendsList.vue';
import Mail from '../mail/Mail.vue';
import GameLog from './GameLog.vue';
import PaymentLog from './PaymentLog.vue';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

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
const currentLog = ref(0);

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
    await nextTick(() => {
        let giftInfoBoard = document.querySelector('log-result-area');
        const windowHeight = window.innerHeight;
        let currentMaxHeight;
        if (windowHeight <= 836 && windowHeight >= 730) {
            currentMaxHeight = '60vh';
        } else if (windowHeight < 730) {
            currentMaxHeight = '55vh';
        } else if (windowHeight > 800) {
            currentMaxHeight = '90vh';
        }
        giftInfoBoard.style.maxHeight = currentMaxHeight;
    });
});
</script>

<template>
    <div
        class="max-w-[450px] px-7 content-wrapper mx-auto"
        :class="{ 'max-h-[80vh] overflow-auto px-[20px]': activeTab === 3 }"
    >
        <div>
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
                            :btnFn="handleLogout"
                            :is-platinum-btn="true"
                        />
                    </div>
                </div>
            </div>
            <div v-else-if="activeTab === 1">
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
            <div
                v-else-if="activeTab === 3"
                class="pt-2 h-[68vh] log-result-area"
            >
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
.content-wrapper::-webkit-scrollbar {
    display: none;
}

@media screen and (max-height: 667px) {
    .content-wrapper {
        max-height: 90vh;
    }
}
</style>
