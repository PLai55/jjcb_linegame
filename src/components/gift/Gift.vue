<script setup>
import { ref, defineAsyncComponent, watch } from 'vue';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import NotificationDot from '@/components/visuals/NotificationDot.vue';
import SendGift from './SendGift.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';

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

const emit = defineEmits(['openPopupMidair', 'close', 'emitParent']);

const { officialProfile } = storeToRefs(useUserInfoStore());

const activeTab = ref(props.activeTabProp);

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
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="tabs w-4/5 text-sm flex gap-x-3 mb-4 mx-auto">
            <button
                v-for="(tab, index) in ['贈禮', '贈禮中心', '收禮中心']"
                :key="index"
                :class="{ active: activeTab === index }"
                @click="activeTab = index"
            >
                {{ tab }}
                <NotificationDot
                    v-if="tab == '贈禮中心' && officialProfile.isExpiredGift"
                    class="top-0 right-0"
                />
                <NotificationDot
                    v-if="tab == '收禮中心' && officialProfile.isReceviedGift"
                    class="top-0 right-0"
                />
            </button>
        </div>

        <div class="w-full h-full">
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
    padding: 24px 0 32px 0;

    /* .tabs {
        width: 100%;
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
        position: absolute;
        top: 0;
        left: 10%;
        width: 80%;
        font-size: 14px;
    } */

    .tabs button {
        flex: 1;
        padding: 8px;
        border: none;
        border-radius: 40px;
        color: white;
        cursor: pointer;

        -webkit-backdrop-filter: blur(1px);
        backdrop-filter: blur(1px);
        box-shadow:
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.147),
            inset -2px -2px 1px 0 #68343f;
        background-color: #a55365;
    }

    .tabs button.active {
        color: white;

        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
        background-color: #4b2b31;
    }
}
</style>
