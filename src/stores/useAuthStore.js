import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: sessionStorage.getItem('auth_token') || '',
        lineAuth: {
            accessToken: '',
            idToken: ''
        }
    }),
    actions: {
        setToken(newToken) {
            this.token = newToken;
            sessionStorage.setItem('auth_token', newToken);
        },
        setLineAuthToken(newAuth) {
            this.lineAuth.accessToken = newAuth.access_token || '';
            this.lineAuth.idToken = newAuth.id_token || '';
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
