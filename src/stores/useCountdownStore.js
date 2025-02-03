import { defineStore } from "pinia";
import { ref } from "vue";

export const useCountdownStore = defineStore('countdown', () => {
    const countdownTimer = ref(null);
    const countdown = ref(0);

    function startCountdown() {
        countdown.value = 60;
        countdownTimer.value = setInterval(() => {
            countdown.value --;

            if (countdown.value <= 0) {
                clearInterval(countdownTimer.value)
            }
        }, 1000)
    }

    function resetCountdown() {
        countdown.value = 0;
        if (countdownTimer.value) {
            clearInterval(countdownTimer.value)
        }
    }

    return {
        countdownTimer,
        countdown,
        startCountdown,
        resetCountdown
    }
})