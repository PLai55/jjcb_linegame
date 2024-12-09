import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: sessionStorage.getItem('auth_token') || '',
        isDirectLoginMode: false // TODO: Demo用，新增直接登入模式的狀態
    }),
    actions: {
        setToken(newToken) {
            this.token = newToken;
            sessionStorage.setItem('auth_token', newToken);
        },
        setDirectLoginMode() {
            this.isDirectLoginMode = true;
            this.setToken('direct-login-token'); // 設置一個特殊的 token
        },
        clearToken() {
            this.token = '';
            this.isDirectLoginMode = false;
            sessionStorage.removeItem('auth_token');
        }
    },
    getters: {
        isAuthenticated: (state) => !!state.token || state.isDirectLoginMod
    }
});
