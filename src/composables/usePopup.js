import { createApp, h, markRaw, nextTick, ref } from 'vue';

export function usePoup() {
    const component = ref(null);
    const isOpen = ref(false);

    function open(componentContent, options = {}) {
        component.value = markRaw(componentContent);

        const container = document.createElement('div');
        document.body.appendChild(container);

        // 外部傳入的emits
        const eventHandlers = Object.keys(options)
            .filter((key) => key.startsWith('on'))
            .reduce((acc, key) => {
                acc[key] = options[key];
                return acc;
            }, {});

        const app = createApp({
            setup() {
                const close = () => {
                    isOpen.value = false;
                };

                const handleAfterLeave = () => {
                    app.unmount();
                    container.remove();
                };

                return () =>
                    h(component.value, {
                        ...options,
                        ...eventHandlers,
                        modelValue: isOpen.value,
                        'onUpdate:modelValue': close,
                        onClose: close,
                        onAfterLeave: handleAfterLeave
                    });
            }
        });

        app.mount(container);

        nextTick(() => {
            isOpen.value = true;
        });
    }

    return { open };
}
