import ReminderPopup from '@/components/play-now/popup/ReminderPopup.vue';
import { createApp, h, nextTick, ref } from 'vue';

export function useReminderPopup() {
    let currentApp = null;
    let currentContainer = null;

    // 顯示提醒彈窗
    function showReminder(content, options = {}) {
        return new Promise((resolve, reject) => {
            // 如果已有彈窗開啟，先關閉
            if (currentApp) {
                closeReminder();
            }

            const container = document.createElement('div');
            document.body.appendChild(container);
            currentContainer = container;

            const isOpen = ref(false);

            const app = createApp({
                setup() {
                    const closePopup = () => {
                        isOpen.value = false;
                    };

                    const handleAfterLeave = () => {
                        if (currentApp === app) {
                            currentApp = null;
                            currentContainer = null;
                        }
                        app.unmount();
                        container.remove();
                    };

                    const handleConfirm = () => {
                        closePopup();
                        resolve();
                    };

                    const handleCancel = () => {
                        closePopup();
                        reject(new Error('User cancelled'));
                    };

                    return () =>
                        h(ReminderPopup, {
                            modelValue: isOpen.value,
                            'onUpdate:modelValue': closePopup,
                            onAfterLeave: handleAfterLeave,
                            onConfirm: handleConfirm,
                            onCancel: options.showCancel
                                ? handleCancel
                                : undefined,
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

            currentApp = app;
            app.mount(container);

            nextTick(() => {
                isOpen.value = true;
            });
        });
    }

    // 關閉提醒彈窗
    function closeReminder() {
        if (currentApp && currentContainer) {
            currentApp.unmount();
            currentContainer.remove();
            currentApp = null;
            currentContainer = null;
        }
    }

    return {
        showReminder,
        closeReminder
    };
}
