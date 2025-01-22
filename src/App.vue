<script setup>
import RegisterDialog from '@/components/visuals/Dialog/RegisterDialog.vue';
import { ChevronUp } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { RouterView, useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const uStore = useUserInfoStore();

const inPlayNowPage = computed(() => {
    return route.path.startsWith('/play-now');
});

const isEventImageShow = computed(
    () => uStore.isLoggin && !route.path.startsWith('/event')
);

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
            class="hidden xl:flex flex-col fixed z-20"
            :class="[isEventImageShow ? 'bottom-4' : 'bottom-36']"
        >
            <RouterLink to="/topup-points">
                <img
                    class="h-36"
                    src="@/assets/images/official/150a.png"
                    alt=""
                />
            </RouterLink>
            <RouterLink
                v-show="isEventImageShow"
                :to="{
                    name: 'event-birkin',
                    params: { name: 'BirkinChallenge' }
                }"
            >
                <img
                    class="h-fit w-fit"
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
                    src="@/assets/images/official/u2xymtx_B.png"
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
