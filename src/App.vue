<script setup>
import RegisterDialog from '@/components/official/Dialog/RegisterDialog.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ChevronUp } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import { Vue3Lottie } from 'vue3-lottie';
import { getUserDevice } from './utils/common';

const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();
const isReady = ref(false);

const playNowButtonData = ref(null);

const inPlayNowPage = computed(() => {
    if (!isReady.value) return false;
    return (
        route.path.startsWith('/play-now') || route.path.startsWith('/NotFound')
    );
});

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

const loadAnimationButton = async () => {
    const isMobile = getUserDevice() === 'mobile';

    if (isMobile) {
        fetch('../public/btn_playnow.json')
            .then((response) => response.json())
            .then((data) => {
                playNowButtonData.value = data;
            })
            .catch((error) => {
                console.error('Error loading animation:', error);
            });
    }
};

onMounted(async () => {
    router.isReady().then(() => {
        isReady.value = true;
    });
    await loadAnimationButton();
});
</script>

<template>
    <!-- 此專案結構 Home 首頁 => 進入 Official 官網資訊頁 => 進入 PlayNow 遊戲頁 -->
    <div class="w-full h-full">
        <!-- HomeLayout and Home -->
        <RouterView />
    </div>
    <div
        v-if="isReady && !inPlayNowPage"
        class="flex flex-col gap-y-2 fixed z-20 bottom-4"
    >
        <RouterLink
            :to="{
                name: 'event-birkin'
            }"
        >
            <img
                class="h-44 w-44 xl:h-4/5 xl:w-4/5 xl:pl-4"
                src="@/assets/images/event/birkin/event.webp"
                alt=""
            />
        </RouterLink>
    </div>
    <div
        v-if="isReady && !inPlayNowPage"
        class="hidden xl:block fixed z-20 bottom-36 right-10"
    >
        <div class="flex flex-col items-center">
            <div
                class="bg-jackpot01 bg-contain bg-bottom p-4 bg-no-repeat text-white flex justify-center items-center text-sm h-12"
            >
                掃描QR code直接體驗
            </div>
            <img
                class="w-40 p-2 bg-white rounded-2xl shadow-2xl"
                src="@/assets/images/official/qrcode.webp"
                alt=""
            />
        </div>
    </div>
    <div
        v-if="isReady && !inPlayNowPage"
        class="z-10 flex flex-col items-center gap-y-4 fixed bottom-12 right-0 lg:right-24"
    >
        <div class="h-28 w-28 lg:hidden">
            <Vue3Lottie :animation-data="playNowButtonData" />
        </div>
        <!-- <button
            type="button"
            class="text-shadow-subtle h-20 w-20 flex flex-col items-center bg-purple-500 text-sm text-white font-bold rounded-full p-3 lg:hidden"
            @click="openPlayNow"
        >
            <MousePointerClick :size="32" />
            立即玩
        </button> -->
        <button
            tyhe="button"
            class="text-shadow-subtle bg-gradient-green shadow-2xl rounded-full p-3"
            @click="scrollToTop"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
    <RegisterDialog v-model="uStore.dialog.register" />
</template>
