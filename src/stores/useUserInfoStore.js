import { defineStore } from 'pinia';

export const useUserInfoStore = defineStore('userInfo', {
    state: () => ({
        userId: sessionStorage.getItem('user_id') || ''
    }),
    actions: {
        setUserId(newUserId) {
            this.userId = newUserId;
            sessionStorage.setItem('user_id', newUserId);
        },
        clearUserId() {
            this.userId = '';
            sessionStorage.removeItem('user_id');
        }
    },
    getters: {
        hasUserId: (state) => !!state.userId
    }
});
