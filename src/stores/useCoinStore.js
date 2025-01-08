import { defineStore } from 'pinia';

export const useCoinStore = defineStore('coin', {
    state: () => ({
        money: 0,
        fortuneMoney: 0
    }),

    getters: {
        formattedMoney: (state) => state.money.toLocaleString(),
        formattedFortuneMoney: (state) => state.fortuneMoney.toLocaleString()
    },

    actions: {
        // 更新兩種錢幣的值
        setCoins(money, fortuneMoney) {
            console.log('Store setCoins 被調用:', { money, fortuneMoney });
            this.money = money;
            this.fortuneMoney = fortuneMoney;
        },

        // 重設金額
        resetCoins() {
            this.money = 0;
            this.fortuneMoney = 0;
        },

        // 如果需要單獨更新某一個值
        setMoney(money) {
            this.money = money;
        },

        setFortuneMoney(fortuneMoney) {
            this.fortuneMoney = fortuneMoney;
        }
    }
});
