import { createApp, h, markRaw, nextTick, ref } from 'vue';

export function usePoup() {
    const component = ref(null);
    const isOpen = ref(false);

    const preventScroll = (event) => {
        event.preventDefault();
    };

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
            // document.body.style.overflow = 'hidden';
            // document.body.style.touchAction = 'none'; // 禁止手勢滾動
            // document.addEventListener('touchmove', preventScroll, {
            //     passive: false
            // });
        });
    }

    function close() {
        isOpen.value = false;
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
        document.removeEventListener('touchmove', preventScroll);
    }

    return { open, close };
}
