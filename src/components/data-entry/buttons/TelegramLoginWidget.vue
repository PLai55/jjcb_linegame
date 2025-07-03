<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';

const telegramWidgetRef = useTemplateRef('telegramWidget');
onMounted(() => {
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.setAttribute('data-telegram-login', 'jjcbLogin_bot');
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '10');
    script.setAttribute('data-auth-url', 'https://localhost:3000/login'); // 你的後端 callback
    script.setAttribute('data-request-access', 'write');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.async = true;
    telegramWidgetRef.value.appendChild(script);

    window.onTelegramAuth = function (user) {
        alert(
            'Logged in as ' +
                user.first_name +
                ' ' +
                user.last_name +
                ' (' +
                user.id +
                (user.username ? ', @' + user.username : '') +
                ')'
        );
    };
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
