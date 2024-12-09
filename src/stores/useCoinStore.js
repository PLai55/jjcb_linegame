import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useMyCoins } from '@/vue-hooks/useMyCoins';

export const useCoinStore = defineStore('coin', () => {
    const coins = ref(0);
    const isLoaded = ref(false);

    const fetchCoins = async () => {
        await refreshCoins();
    };

    const refreshCoins = async () => {
        try {
            const myCoins = await useMyCoins();
            coins.value = myCoins.value;
            isLoaded.value = true;
        } catch (error) {
            console.error('Failed to fetch coins:', error);
        }
    };

    return { coins, fetchCoins, refreshCoins };
});
