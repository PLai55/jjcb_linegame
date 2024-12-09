<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
    <div class="text-[#ffffff] relative text-center py-[10%]">
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <router-link to="/">回到首頁</router-link>
    </div>
</template>
