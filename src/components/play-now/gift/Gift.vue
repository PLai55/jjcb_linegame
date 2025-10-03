<script setup>
import { ref, defineAsyncComponent, watch } from 'vue';
import CurrentCoin from '@/components/play-now/charge/CurrentCoin.vue';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import SendGift from './SendGift.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { isSoundsOpen, setSound, subMenuBtnSound } from '@/utils/soundsManager';

const GiftReciveCenter = defineAsyncComponent(
    () => import('./GiftReciveCenter.vue')
);
const GiftGiveCenter = defineAsyncComponent(
    () => import('./GiftGiveCenter.vue')
);

const props = defineProps({
    activeTabProp: Number,
    navigateToPage: Function,
    updateTitle: Function,
    openPopup: Function,
    setReturnable: Function,
    pageData: Object || null
});

const emit = defineEmits([
    'openPopupMidair',
    'close',
    'emitParent',
    'getActivedTab'
]);

const { officialProfile } = storeToRefs(useUserInfoStore());

const activeTab = ref(props.activeTabProp);

const handleChangeTab = (activedTab) => {
    setSound(subMenuBtnSound, isSoundsOpen);
    activeTab.value = activedTab;
};
watch(
    () => activeTab.value,
    () => {
        if (activeTab.value === 1) {
            officialProfile.value.isExpiredGift = false;
        }
        if (activeTab.value === 2) {
            officialProfile.value.isReceviedGift = false;
        }
    }
);
</script>
<template>
    <div class="w-full h-full content-wrapper">
        <div class="tabs w-[90%] text-sm flex gap-4 mb-4 mx-auto">
            <button
                v-for="(tab, index) in ['贈禮', '贈禮中心', '收禮中心']"
                :key="index"
                :class="{ active: activeTab === index }"
                @click="handleChangeTab(index)"
            >
                {{ tab }}
                <NotificationDot
                    v-if="tab == '贈禮中心' && officialProfile.isExpiredGift"
                    class="-top-[0.2rem] -right-1"
                />
                <NotificationDot
                    v-if="tab == '收禮中心' && officialProfile.isReceviedGift"
                    class="-top-[0.2rem] -right-1"
                />
            </button>
        </div>

        <div class="giftInfoArea px-3">
            <SendGift
                v-if="activeTab === 0"
                :navigateToPage="props.navigateToPage"
                :pageData="props.pageData"
                @openPopupMidair="
                    (title, content, props) =>
                        emit('openPopupMidair', title, content, props)
                "
                @close="emit('close')"
            />
            <GiftGiveCenter v-else-if="activeTab === 1" />
            <GiftReciveCenter v-else-if="activeTab === 2" />
        </div>
    </div>
    <CurrentCoin />
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding-top: 10px;

    .tabs button {
        flex: 1;
        padding: 8px;
        border: none;
        border-radius: 8px;
        color: white;
        cursor: pointer;

        background-image: linear-gradient(to bottom, #c69f88, #b48069);
        display: block;
        padding: 10px 5px;
        border-radius: 8px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            0 3px 5px 0 rgba(0, 0, 0, 0.32),
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247);
    }

    .tabs button.active {
        color: white;
        background-image: linear-gradient(to bottom, #4c2615, #ac692e);
        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2),
            0 3px 5px 0 rgba(0, 0, 0, 0.32);
        background-color: #4b2b31;
    }

    .giftInfoArea {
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
}
</style>
