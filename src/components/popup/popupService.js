import { createApp, h, ref, nextTick } from 'vue';
import ReminderPopup from './ReminderPopup.vue';

export function showReminder(content) {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const isOpen = ref(false);

    // 3. 建立 Vue 應用
    const app = createApp({
        setup() {
            const closePopup = () => {
                isOpen.value = false;
            };

            // 監聽動畫完成後才移除 DOM
            const handleAfterLeave = () => {
                app.unmount();
                container.remove();
            };

            return () =>
                h(
                    ReminderPopup,
                    {
                        modelValue: isOpen.value,
                        'onUpdate:modelValue': closePopup,
                        onAfterLeave: handleAfterLeave,
                        title: '溫馨提醒',
                        content: content
                    },
                    {
                        // **使用 slot="content" 來顯示純文字**
                        content: () => content
                        // **使用 slot="footer" 來顯示按鈕**
                    }
                );
        }
    });

    app.mount(container);

    nextTick(() => {
        isOpen.value = true;
    });
}
