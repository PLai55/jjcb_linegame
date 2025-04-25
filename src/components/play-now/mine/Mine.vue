<script setup>
import { onMounted, ref, watch } from 'vue';
// Router & Methods
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';

// MyGuild我的公會 '/mine/MyGuild';
import MyGuild from '@/components/play-now/mine/MyGuild.vue';
import GuildRules from '@/components/play-now/mine/GuildRules.vue';

// Vue Hooks Loading
import Loading from '@/components/feedback/Loading';
import { useLoading } from '@/composables/useLoading';

import { useUserInfoStore } from '@/stores/useUserInfoStore';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { isLoaded, registerChild, setChildLoaded } = useLoading('mine', emit);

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
            registerChild('MyGuild');
            registerChild('accountInfo');
            registerChild('phoneVerify');
            break;
        case 1:
            registerChild('paymentLog');

            break;
        case 2:
            registerChild('gameLog');
            break;
        default:
            registerChild('MyGuild');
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

watch(isLoaded, (newValue) => {
    if (newValue) {
        // 初始預設 MyGuild的所有組件都加載完成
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
        <div>
            <div v-if="activeTab === 0">
                <MyGuild
                    @componentLoaded="setChildLoaded('MyGuild')"
                    @openPopupMidair="openPopupMidair"
                />
            </div>
            <div v-else-if="activeTab === 1">
                <GuildRules
                    @componentLoaded="setChildLoaded('GuildRules')"
                    @openPopupMidair="openPopupMidair"
                />
            </div>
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
