<script setup>
import { exchangeCoin } from '@/api/game';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { onActivated, onMounted, ref, useTemplateRef } from 'vue';

const props = defineProps({
    amountPay: {
        type: Number,
        default: 0
    },
    amountFree: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['openTopup']);

const { openPopup } = useDynamicPopup();
const { officialProfile } = storeToRefs(useUserInfoStore());

const refreshButton = useTemplateRef('refreshButton');

// Toast 相關狀態
const showRefreshTip = ref(false);

// 顯示刷新提示的函數
const showRefreshToast = () => {
    showRefreshTip.value = true;
    setTimeout(() => {
        showRefreshTip.value = false;
    }, 3000); // 顯示 3 秒
};

const refreshCoin = async () => {
    try {
        if (refreshButton.value.classList.contains('animate-spin')) {
            return;
        }
        officialProfile.value.amountFree = 0;
        officialProfile.value.amountPay = 0;
        refreshButton.value.classList.add('animate-spin');

        const result = await exchangeCoin();
        const { data } = result.data;
        useUserInfoStore().setOfficialProfile(data);

        setTimeout(async () => {
            if (refreshButton.value.classList.contains('animate-spin')) {
                refreshButton.value.classList.remove('animate-spin');
            }
        }, 1500);
    } catch (err) {
        console.error(err);
    }
};

onMounted(async () => {
    setTimeout(() => {
        showRefreshToast();
    }, 1000);

    await refreshCoin();
});

onActivated(() => {
    showRefreshToast();
});
</script>
<template>
    <div class="bg relative w-full px-5 py-2 flex justify-between items-center">
        <div
            class="flex items-center gap-x-2 cursor-pointer"
            @click="emit('openTopup')"
        >
            <img
                src="@/assets/images/play-now/icon-coin-01.webp"
                alt="寶幣"
                class="h-6 w-6"
            />
            <NumberCounter class="text-white" :end="props.amountPay" />
        </div>

        <div
            class="flex items-center gap-x-2 cursor-pointer"
            @click="emit('openTopup')"
        >
            <img
                src="@/assets/images/play-now/icon-coin-02.webp"
                alt="幸運幣"
                class="h-6 w-6"
            />
            <NumberCounter class="text-white" :end="props.amountFree" />
        </div>

        <img
            src="@/assets/images/play-now/refresh.png"
            alt="刷新錢包"
            ref="refreshButton"
            class="w-6 h-6 cursor-pointer"
            @click="refreshCoin"
        />

        <!-- TODO 發財金提示訊息 -->
        <!-- <div class="will-change-transform absolute z-10">
            <img
                src="@/assets/images/play-now/lucky-notice.webp"
                class="w-20 cursor-pointer animate__animated animate__pulse animate__infinite"
                alt=""
                @click="openPopup(FortuneGoldPopup)"
            />
        </div>
        <div
            class="will-change-transform absolute -left-12 -bottom-8 z-10 w-48 gap-x-1 cursor-pointer flex flex-nowrap items-center bg-gray-800 rounded-lg p-0.5 animate__animated animate__pulse animate__infinite"
            @click="openPopup(FortuneGoldPopup)"
        >
            <img
                src="@/assets/images/play-now/icon-attention.webp"
                class="w-5"
                alt=""
            />
            <p class="text-white text-xs">您有發財金，立即點擊領取！</p>
        </div> -->

        <!-- Refresh Tip Toast -->
        <Transition name="fade">
            <div
                v-if="showRefreshTip"
                class="absolute -bottom-10 right-2 z-10 cursor-pointer"
                @click="refreshCoin"
            >
                <div
                    class="tip-content bg-black/80 text-white px-4 py-2 rounded-full text-sm flex items-center shadow-lg mr-0 ml-auto w-fit"
                >
                    <div class="flex items-center space-x-1">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-4 w-4 text-yellow-500"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clip-rule="evenodd"
                            />
                        </svg>
                        <span>點擊刷新寶幣</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-4 w-4 text-yellow-500 animate-bounce"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M5 10l7-7m0 0l7 7m-7-7v18"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>
<style scoped>
.bg {
    background-color: #875d4c;
}
.number {
    font-family: Inter;
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
