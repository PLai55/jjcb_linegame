<script setup>
import { ref, computed, watch, useTemplateRef } from 'vue';
import { X } from 'lucide-vue-next';

const props = defineProps({
    title: String
});

const dialogRef = useTemplateRef('dialogRef');
const visible = defineModel();

watch(
    () => visible.value,
    () => {
        if (visible.value) {
            dialogRef.value.showModal();
        } else {
            dialogRef.value.close();
        }
    }
);
</script>

<template>
    <Transition
        name="fade"
        enter-active-class="animate__animated animate__zoomIn"
    >
        <dialog
            v-show="visible"
            ref="dialogRef"
            class="popup max-w-430 w-2/3 fixed z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-1/3 drop-shadow-xl"
        >
            <div class="relative mb-20">
                <div
                    class="popup-header header-box absolute top-0 left-1/2 -translate-x-1/2 w-2/3 flex justify-center items-center"
                >
                    <div class="title-wrapper flex items-center justify-center">
                        <span class="font-black tracking-wider py-2">
                            {{ title || '測試' }}
                        </span>
                    </div>
                </div>
            </div>
            <slot name="content"></slot>
            <slot name="footer"></slot>
        </dialog>
    </Transition>
</template>

<style scoped>
.content {
    padding-top: 15px;
    padding-bottom: 15px;
    mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 5%,
        black 95%,
        transparent 100%
    );

    &::-webkit-scrollbar {
        height: 4px;
        width: 7px;
    }
    &::-webkit-scrollbar-track {
        background-color: transparent;
        margin: 20px;
    }
    &::-webkit-scrollbar-thumb {
        border-radius: 10px;
        width: 4px;
        background-color: #b199a6;
    }
}

.content {
    padding-top: 15px;
    padding-bottom: 15px;
    mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 5%,
        black 95%,
        transparent 100%
    );

    &::-webkit-scrollbar {
        height: 4px;
        width: 7px;
    }
    &::-webkit-scrollbar-track {
        background-color: transparent;
        margin: 20px;
    }
    &::-webkit-scrollbar-thumb {
        border-radius: 10px;
        width: 4px;
        background-color: #b199a6;
    }
}

.popup {
    border-image: url(@/assets/images/play-now/popup-frame.png) 50 fill/38px/8px;
}
.popup-header {
    background-size: 100% 100%;

    .normal {
        flex: 1 1;
        max-width: 120px;
    }

    .normal span {
        padding: 10px 20px;
        height: 28px;
        border-radius: 100px;
        box-shadow:
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
            inset -2px -2px 1px 0 #56405b;
        background-color: #8a6691;
    }

    .active {
        flex: 1 1;
        max-width: 120px;
    }

    .active span {
        height: 28px;
        padding: 10px 20px;
        border-radius: 100px;
        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
        background-color: #413243;
    }

    .title-wrapper {
        flex: 1 1;
        /* justify-content: center;
        align-items: center;
        flex-direction: row; */
        background-color: #935eaa;
        border-radius: 100px;
        span {
            background: linear-gradient(0deg, #e7c761 0%, #ffffff 100%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
            white-space: nowrap;
        }
        position: relative;

        &::after {
            content: '';
            position: absolute;
            width: 98%;
            height: 94%;
            border-radius: 1000px;
            border-color: #da90b7;
            border-width: 1px;
        }
    }
}

.close-footer {
    background-image: url(@/assets/images/play-now/close-footer.png);
    background-size: 100% 100%;
    /* animation: fadeInUp 1s; */

    .btn-close {
        background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
        box-shadow:
            0 8px 16px 0 rgba(69, 34, 1, 0.32),
            inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
            inset 0 2px 1px 0 #fafafa;
        text-shadow: 1px 1px 0 #fff8e4;
    }
}

.text-small {
    font-size: 14px;
}

.text-medium {
    font-size: 20px;
}
</style>
