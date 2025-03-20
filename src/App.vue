<script setup>
import RegisterDialog from '@/components/official/Dialog/RegisterDialog.vue';
import { useUTMSource } from '@/composables/useUTMSource';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ChevronUp } from 'lucide-vue-next';
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import { openPlayNow } from './utils/common';

const route = useRoute();
const uStore = useUserInfoStore();
const { qrCodeImage } = useUTMSource();

const inPlayNowPage = computed(() => {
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
</script>

<template>
    <!-- 此專案結構 Home 首頁 => 進入 Official 官網資訊頁 => 進入 PlayNow 遊戲頁 -->
    <div>
        <div class="w-full h-full">
            <!-- HomeLayout and Home -->
            <RouterView />
        </div>
        <div
            v-if="!inPlayNowPage"
            class="flex flex-col gap-y-2 fixed z-20 bottom-4"
        >
            <a class="cursor-pointer" @click="openPlayNow()">
                <img
                    class="h-24 xl:h-32"
                    src="@/assets/images/official/charge-now.png"
                    alt=""
                />
            </a>
            <RouterLink
                :to="{
                    name: 'event-birkin'
                }"
            >
                <img
                    class="h-44 w-44 xl:h-4/5 xl:w-4/5 xl:pl-4"
                    src="@/assets/images/event/birkin/event.png"
                    alt=""
                />
            </RouterLink>
        </div>
        <div
            v-if="!inPlayNowPage"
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
                    :src="qrCodeImage"
                    alt=""
                />
            </div>
        </div>
        <button
            v-if="!inPlayNowPage"
            tyhe="button"
            class="z-10 fixed bottom-12 right-10 lg:right-24 text-shadow-subtle bg-gradient-green shadow-2xl rounded-full p-3"
            @click="scrollToTop"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
    <RegisterDialog v-model="uStore.dialog.register" />
</template>
