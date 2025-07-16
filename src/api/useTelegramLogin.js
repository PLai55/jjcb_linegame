import { telegramLogin } from '@/api/account.js';

export function useTelegramLogin(botUsername) {
    window.handleTelegramLogin = (user) => {
        telegramLogin(user);
    };

    const loadTelegramWidget = () => {
        const existing = document.getElementById('telegram-widget');
        if (existing) existing.remove();

        const script = document.createElement('script');
        script.id = 'telegram-widget';
        script.src = 'https://telegram.org/js/telegram-widget.js?22';
        script.setAttribute('data-telegram-login', botUsername);
        script.setAttribute('data-size', 'large');
        script.setAttribute('data-userpic', 'false');
        script.setAttribute('data-radius', '10');
        script.setAttribute('data-onauth', 'handleTelegramLogin(user)');
        script.setAttribute('data-request-access', 'write');
        script.async = true;
        document.body.appendChild(script);
    };
    return { loadTelegramWidget };
}
