import ReceivePopup from '@/components/play-now/popup/ReceivePopup.vue';
import { createApp, h, markRaw, nextTick, ref } from 'vue';

export function useDynamicPopup() {
    let currentApp = null;
    let currentContainer = null;
    const isOpen = ref(false);

    const preventScroll = (event) => {
        event.preventDefault();
    };

    // 核心創建彈窗邏輯
    function createPopup(component, props = {}, options = {}) {
        // 如果已有彈窗開啟，先關閉
        if (currentApp) {
            closePopup();
        }

        const container = document.createElement('div');
        document.body.appendChild(container);
        currentContainer = container;

        // 支援 Promise 模式
        const promise = options.usePromise
            ? new Promise((resolve) => {
                  options._resolve = resolve;
              })
            : null;

        const app = createApp({
            setup() {
                const handleClose = () => {
                    isOpen.value = false;
                    if (options._resolve) {
                        options._resolve();
                    }
                };

                const handleAfterLeave = () => {
                    if (currentApp === app) {
                        currentApp = null;
                        currentContainer = null;
                    }
                    app.unmount();
                    container.remove();
                };

                return () =>
                    h(component, {
                        ...props,
                        modelValue: isOpen.value,
                        'onUpdate:modelValue': handleClose,
                        onClose: handleClose,
                        onAfterLeave: handleAfterLeave
                    });
            }
        });

        currentApp = app;
        app.mount(container);

        nextTick(() => {
            isOpen.value = true;
            // 可選的禁止滾動
            if (options.preventScroll) {
                document.body.style.overflow = 'hidden';
                document.body.style.touchAction = 'none';
                document.addEventListener('touchmove', preventScroll, {
                    passive: false
                });
            }
        });

        return promise;
    }

    // 通用彈窗（原 usePopup 功能）
    function openPopup(component, options = {}) {
        // 外部傳入的 emits
        const eventHandlers = Object.keys(options)
            .filter((key) => key.startsWith('on'))
            .reduce((acc, key) => {
                acc[key] = options[key];
                return acc;
            }, {});

        const props = {
            ...options,
            ...eventHandlers
        };

        createPopup(markRaw(component), props, {
            preventScroll: options.preventScroll || false
        });
    }

    // 獎勵彈窗（原 useReceivePopup 功能）
    function openReceivePopup(items = []) {
        const props = {
            title: '領取成功',
            receiveItems: items
        };

        return createPopup(ReceivePopup, props, {
            usePromise: true
        });
    }

    // 關閉彈窗
    function closePopup() {
        if (isOpen.value) {
            isOpen.value = false;
            // 恢復滾動
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
            document.removeEventListener('touchmove', preventScroll);
        }
    }

    return {
        openPopup, // 替代 usePoup().open
        openReceivePopup, // 替代 showReceivePopup
        closePopup, // 替代 usePoup().close
        isOpen // 當前開啟狀態
    };
}
