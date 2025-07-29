import { createApp, h, ref } from 'vue';
import Loading from './Loading.vue';

let appInstance = null;
let container = null;
let isVisible = ref(false);
let loadingCounter = ref(0);

export function showLoading() {
    loadingCounter.value++;
    
    if (!appInstance) {
        container = document.createElement('div');
        document.body.appendChild(container);

        appInstance = createApp({
            setup() {
                return () => h(Loading, { visible: isVisible.value });
            }
        });

        appInstance.mount(container);
    }

    isVisible.value = true;
}

export function hideLoading() {
    loadingCounter.value = Math.max(0, loadingCounter.value - 1);
    
    if (loadingCounter.value === 0 && appInstance) {
        setTimeout(() => {
            isVisible.value = false;
            if (appInstance) {
                appInstance.unmount();
                appInstance = null;
                if (container) {
                    document.body.removeChild(container);
                    container = null;
                }
            }
        }, 300);
    }
}
