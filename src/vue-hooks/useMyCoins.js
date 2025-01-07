import { computed } from 'vue';
import { requestGameMoneyBack } from '@/api/member/wallet/requestGameMoneyBack';
import { myMoney } from '@/api/member/wallet/myMoney';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCoinStore } from '@/stores/useCoinStore';

export function useMyCoins() {
    const authStore = useAuthStore();
    const coinStore = useCoinStore();

    const updateCoins = async () => {
        console.log('Vue Hook: useMyCoins -> updateCoins');
        console.log('開始更新金幣');
        try {
            const token = authStore.token;

            // 1. 請求遊戲金錢回收
            await requestGameMoneyBack(token);

            // 2. 獲取更新後的錢包金額
            const response = await myMoney(token);
            console.log('API 返回:', response);

            if (response.status === 'ok') {
                coinStore.setCoins(
                    response.data.money,
                    response.data.fortuneMoney
                );
                console.log('更新後的 store 值:', {
                    money: coinStore.money,
                    fortuneMoney: coinStore.fortuneMoney
                });
            }
        } catch (error) {
            console.error('Fetching Coins Error:', error);
        }
    };

    return {
        updateCoins,
        money: computed(() => coinStore.money),
        fortuneMoney: computed(() => coinStore.fortuneMoney),
        formattedMoney: computed(() => coinStore.formattedMoney),
        formattedFortuneMoney: computed(() => coinStore.formattedFortuneMoney)
    };
}
