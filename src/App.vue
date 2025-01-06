<script setup>
import { RouterView } from 'vue-router';
import { ChevronUp } from 'lucide-vue-next';
</script>

<template>
    <!-- 此專案結構 Home 首頁 => 進入 Official 官網資訊頁 => 進入 PlayNow 遊戲頁 -->
    <div id="app">
        <div class="w-full h-full bg-[#bb000f] overflow-y-hidden">
            <!-- HomeLayout and Home -->
            <RouterView />
        </div>
        <button
            tyhe="button"
            class="z-10 fixed bottom-12 right-10 lg:right-24 text-shadow-subtle bg-green-gradient shadow-2xl rounded-full p-3"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
</template>
