import { ref } from 'vue';
import { myWalletMoney } from '@/api/member/myWalletMoney';
import { useAuthStore } from '@/stores/useAuthStore';

export async function useMyCoins() {
    const myCoins = ref(0);
    try {
        const authStore = useAuthStore();
        const token = authStore.token;

        const response = await myWalletMoney(token);
        // console.log('myWalletMoney API Response: ', response);

        if (response.status === 'ok') {
            myCoins.value = response.data.money;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }

    return myCoins;
}
