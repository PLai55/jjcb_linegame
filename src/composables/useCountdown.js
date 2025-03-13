import { format } from 'date-fns';
import { ref, watch, onBeforeUnmount, computed } from 'vue';

export function useCountdown(initialTime = 0) {
    const reminderTime = ref(initialTime);
    let timer = null;

    const formatTime = computed(() => {
        const hours = Math.floor(reminderTime.value / 3600);
        const minutes = Math.floor((reminderTime.value % 3600) / 60);
        const seconds = reminderTime.value % 60;

        const date = new Date(0);
        date.setHours(hours, minutes, seconds, 0);
        return format(date, 'HH:mm:ss');
    });

    const start = () => {
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
            if (reminderTime.value > 0) {
                reminderTime.value--;
            } else {
                clearInterval(timer);
            }
        }, 1000);
    };

    const stop = () => {
        if (timer) clearInterval(timer);
    };

    const reset = (newTime) => {
        stop();
        reminderTime.value = newTime;
        start();
    };

    watch(reminderTime, (newTime) => {
        if (newTime > 0) {
            reset(newTime);
        }
    });

    onBeforeUnmount(() => {
        stop();
    });

    return {
        reminderTime,
        formatTime,
        start,
        stop,
        reset
    };
}
