import { createApp, h, ref, nextTick } from 'vue';
import ReminderPopup from './ReminderPopup.vue';

export function showReminder(content, options = {}) {
    return new Promise((resolve, reject) => {
        const container = document.createElement('div');
        document.body.appendChild(container);

        const isOpen = ref(false);

        const app = createApp({
            setup() {
                const closePopup = () => {
                    isOpen.value = false;
                };

                const handleAfterLeave = () => {
                    app.unmount();
                    container.remove();
                };

                const handleConfirm = () => {
                    closePopup();
                    resolve();
                };

                return () =>
                    h(ReminderPopup, {
                        modelValue: isOpen.value,
                        'onUpdate:modelValue': closePopup,
                        onAfterLeave: handleAfterLeave,
                        onConfirm: handleConfirm,
                        title: options.title || '溫馨提醒',
                        content: content,
                        showCancel: options.showCancel || false,
                        confirmText: options.confirmText || '確定',
                        cancelText: options.cancelText || '取消',
                        confirmColor: options.confirmColor || 'green',
                        cancelColor: options.cancelColor || 'gray'
                    });
            }
        });

        app.mount(container);

        nextTick(() => {
            isOpen.value = true;
        });
    });
}
