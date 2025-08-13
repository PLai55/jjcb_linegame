<script setup>
import RegisterDialog from '@/components/official/Dialog/RegisterDialog.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ChevronUp } from 'lucide-vue-next';
import { computed, onMounted, ref, nextTick } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import { Vue3Lottie } from 'vue3-lottie';
import { useThirdPartyLogin } from './composables/useThirdPartyLogin';
import { openPlayNow } from './utils/common';

const route = useRoute();
const router = useRouter();
const uStore = useUserInfoStore();
const isReady = ref(false);
const { handleLogin } = useThirdPartyLogin();

const playNowButtonData = ref(null);

const inPlayNowPage = computed(() => {
    if (!isReady.value) return false;
    return (
        route.path.startsWith('/play-now') || route.path.startsWith('/NotFound')
    );
});

window.addEventListener('storage', (e) => {
    if (e.key === 'TGResponseData' && e.newValue) {
        const data = JSON.parse(e.newValue);
        const uStore = useUserInfoStore();
        uStore.setOfficialProfile(data);
        // uStore.isLoggin = true;
        localStorage.removeItem('TGResponseData');
    }
});

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

const loadAnimationButton = async () => {
    fetch('/data/btn_playnow.json')
        .then((response) => response.json())
        .then((data) => {
            playNowButtonData.value = data;
        })
        .catch((error) => {
            console.error('Error loading animation:', error);
        });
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
        class="flex flex-col gap-y-2 fixed z-20 bottom-[16px] left-[16px]"
    >
        <RouterLink
            :to="{
                name: 'event-gold'
            }"
        >
            <img
                class="event-hyper-link-img h-[40%] w-[40%] sm:h-4/5 sm:w-4/5 sm:pl-4"
                src="@/assets/images/event/birkin/event.webp"
                alt=""
            />
        </RouterLink>
    </div>
    <div
        v-if="isReady && !inPlayNowPage"
        class="event-hyper-link-img flex flex-col gap-y-2 fixed z-[10] left-[16px] bottom-[135px] sm:bottom-[250px]"
    >
        <RouterLink
            :to="{
                name: 'event-morisawa_kana'
            }"
        >
            <img
                class="h-[40%] w-[40%] sm:h-4/5 sm:w-4/5 sm:pl-4"
                src="@/assets/images/event/birkin/event-icon.webp"
                alt=""
            />
        </RouterLink>
    </div>
    <div
        v-if="isReady && !inPlayNowPage"
        class="z-10 flex flex-col items-center gap-y-4 fixed bottom-12 right-0 lg:right-8"
    >
        <div class="h-28 w-28 cursor-pointer" @click="openPlayNow">
            <Vue3Lottie :animation-data="playNowButtonData" />
        </div>
        <button
            tyhe="button"
            class="text-shadow-subtle bg-gradient-to-b from-[#FAD0A4] to-[#AB6922] shadow-2xl rounded-full p-3"
            @click="scrollToTop"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
    <RegisterDialog v-model="uStore.dialog.register" />
</template>
