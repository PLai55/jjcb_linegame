import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useCountdownStore = defineStore('countdown', () => {
    const countdownTimer = ref(null);
    const countdown = ref(0);

    function startCountdown() {
        if (countdownTimer.value) return;

        countdown.value = 60;
        countdownTimer.value = setInterval(() => {
            countdown.value--;

            if (countdown.value <= 0) {
                clearInterval(countdownTimer.value);
                countdownTimer.value = null;
            }
        }, 1000);
    }

    function resetCountdown() {
        if (countdownTimer.value) {
            clearInterval(countdownTimer.value);
            countdown.value = 0;
            countdownTimer.value = null;
        }
        startCountdown();
    }

    return {
        countdownTimer,
        countdown,
        startCountdown,
        resetCountdown
    };
});
