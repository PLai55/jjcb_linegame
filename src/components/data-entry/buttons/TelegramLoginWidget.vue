<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import { telegramLogin } from '@/api/account';
const telegramWidgetRef = useTemplateRef('telegramWidget');
onMounted(() => {
    window.onTelegramAuth = function (user) {
        telegramLogin(user);
    };
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login', 'jjcbdev9453bot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '10');
    // script.setAttribute('data-auth-url',); // 你的後端 callback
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
    <div ref="telegramWidget"></div>
</template>
