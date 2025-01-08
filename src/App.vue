<script setup>
import RegisterDialog from '@/components/visuals/Dialog/RegisterDialog.vue';
import { ChevronUp } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { RouterView, useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const uStore = useUserInfoStore();

const showScrollButton = computed(() => {
    return !route.path.startsWith('/play-now');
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
    <div id="app">
        <div class="w-full h-full bg-[#bb000f] overflow-y-hidden">
            <!-- HomeLayout and Home -->
            <RouterView />
        </div>
        <button
            v-if="showScrollButton"
            tyhe="button"
            class="z-10 fixed bottom-12 right-10 lg:right-24 text-shadow-subtle bg-green-gradient shadow-2xl rounded-full p-3"
            @click="scrollToTop"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
    <RegisterDialog v-model="uStore.dialog.register" />
</template>
