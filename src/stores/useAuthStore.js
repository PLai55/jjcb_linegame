import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: sessionStorage.getItem('auth_token') || ''
    }),
    actions: {
        setToken(newToken) {
            this.token = newToken;
            sessionStorage.setItem('auth_token', newToken);
        },
        clearToken() {
            this.token = '';
            sessionStorage.removeItem('auth_token');
        }
    },
    getters: {
        isAuthenticated: (state) => !!state.token || state.isDirectLoginMod
    }
});
