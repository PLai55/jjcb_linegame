import logout from '@/api/auth/logout';
import { useLocalStorage } from './useLocalStorage';
// import { useAuthStore } from '@/stores/useAuthStore';

export async function useLogout() {
    // const authStore = useAuthStore();
    // const token = authStore.token;

    const response = await logout();
    if (response.status === 'ok') {
        useLocalStorage.clearAll();
    }
}
