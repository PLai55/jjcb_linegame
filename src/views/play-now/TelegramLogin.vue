<script setup>
import TelegramLoginWidget from '@/components/data-entry/buttons/TelegramLoginWidget.vue';
import { onMounted } from 'vue';
onMounted(() => {
    console.log(new URL(window.location.href).href.toString());
});
</script>
<template>
    <div
        class="w-full h-full justify-center flex bg-white main-content relative"
    >
        <TelegramLoginWidget />
    </div>
</template>
<style scoped>
body {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
}

.main-content {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    max-width: 450px;
    margin: 0 auto;
    box-sizing: border-box;
}
</style>
