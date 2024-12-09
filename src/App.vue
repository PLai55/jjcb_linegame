<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
    <!-- 此專案結構 Home 首頁 => 進入 Official 官網資訊頁 => 進入 PlayNow 遊戲頁 -->
    <div id="app">
        <div class="w-full h-full bg-[#bb000f] overflow-y-hidden">
            <!-- HomeLayout and Home -->
            <RouterView />
        </div>
    </div>
</template>
