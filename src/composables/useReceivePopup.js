import ReceivePopup from '@/components/play-now/popup/ReceivePopup.vue';
import { createApp, h, nextTick, ref } from 'vue';

export function showReceivePopup(receiveItems = []) {
    return new Promise((resolve) => {
        const container = document.createElement('div');
        document.body.appendChild(container);

        const isOpen = ref(false);

        const app = createApp({
            setup() {
                const closePopup = async () => {
                    isOpen.value = false;
                    resolve();
                };

                const handleAfterLeave = () => {
                    app.unmount();
                    container.remove();
                };

                return () =>
                    h(ReceivePopup, {
                        title: '領取成功',
                        modelValue: isOpen.value,
                        receiveItems: receiveItems,
                        'onUpdate:modelValue': closePopup,
                        onClose: closePopup,
                        onAfterLeave: handleAfterLeave
                    });
            }
        });

        app.mount(container);

        nextTick(() => {
            isOpen.value = true;
        });
    });
}
