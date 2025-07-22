<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import { useTelegramLogin } from '@/api/useTelegramLogin.js';

const { handleTelegramLogin } = useTelegramLogin();
const telegramWidgetRef = useTemplateRef('telegramWidget');
onMounted(() => {
    const currentUrl = new URL(window.location.href).href.toString();
    window.onTelegramAuth = function (user) {
        currentUrl.includes('play-now')
            ? handleTelegramLogin(user, true)
            : handleTelegramLogin(user, false);
    };
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login', 'jjcbdev9453bot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '10');
    script.setAttribute('data-request-access', 'write');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.async = true;
    telegramWidgetRef.value.appendChild(script);
});

onBeforeUnmount(() => {
    if (telegramWidgetRef.value) {
        telegramWidgetRef.value.innerHTML = '';
    }
    delete window.onTelegramAuth;
});
</script>
<template>
    <div
        ref="telegramWidget"
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center bg-white"
    ></div>
</template>
