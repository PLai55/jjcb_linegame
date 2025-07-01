import { ref } from 'vue';

export function useTelegramLogin() {
  const telegramBotName = import.meta.env.VITE_TELEGRAM_BOT_NAME;
  const telegramApiToken = import.meta.env.VITE_TELEGRAM_API_TOKEN; // For testing, ideally handled backend

  // Define the global callback function for Telegram authentication
  window.onTelegramAuth = (user) => {
    console.log('Telegram User Data:', user);
    // Here you would typically send the user data to your backend for verification and actual login
    // For testing, we'll just log it.
    alert(`Logged in as ${user.first_name} ${user.last_name || ''}!`);
  };

  // No need to return loginWithTelegram as the widget handles the click directly
  return {};
}

