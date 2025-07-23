<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import { useTelegramLogin } from '@/api/useTelegramLogin.js';
import { showLoading, hideLoading } from '@/components/feedback/loadingService';

const { handleTelegramLogin } = useTelegramLogin();
const telegramWidgetRef = useTemplateRef('telegramWidget');
onMounted(() => {
    let isPlayNow = JSON.parse(localStorage.getItem('isPlayNow'));
    window.onTelegramAuth = function (user) {
        handleTelegramLogin(user, isPlayNow);
    };
    showLoading();
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login', 'jjcbdev9453bot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '10');
    script.setAttribute('data-request-access', 'write');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.async = true;
    telegramWidgetRef.value.appendChild(script);
    hideLoading();
});

onBeforeUnmount(() => {
    if (telegramWidgetRef.value) {
        telegramWidgetRef.value.innerHTML = '';
    }
    delete window.onTelegramAuth;
});
</script>
<template>
    <div ref="telegramWidget" class="flex justify-center px-8 py-6"></div>
</template>
