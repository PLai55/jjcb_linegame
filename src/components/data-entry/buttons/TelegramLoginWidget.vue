<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import { telegramLogin } from '@/api/account';
import { nextTick } from 'vue';
import { useTelegramLogin } from '@/api/useTelegramLogin.js';

const { handleTelegramLogin } = useTelegramLogin();
const telegramWidgetRef = useTemplateRef('telegramWidget');
onMounted(() => {
    window.onTelegramAuth = function (user) {
        handleTelegramLogin(user);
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

    nextTick(() => {
        setTimeout(() => {
            const iframe = telegramWidgetRef.value.querySelector('iframe');
            if (iframe) {
                iframe.classList.add('w-full', 'cursor-pointer');
            }
        }, 100);
    });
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
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full z-1"
    ></div>
</template>
