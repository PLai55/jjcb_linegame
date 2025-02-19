import { createApp, h, ref } from 'vue';
import Loading from './Loading.vue';

let appInstance = null;
let isVisible = ref(false);

export function showLoading() {
    if (!appInstance) {
        const container = document.createElement('div');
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
    if (appInstance) {
        setTimeout(() => {
            isVisible.value = false;
            if (appInstance) {
                appInstance.unmount();
                appInstance = null;
            }
        }, 300);
    }
}
