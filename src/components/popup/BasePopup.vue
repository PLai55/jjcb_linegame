<script setup>
import { X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';
import { ref, watch, nextTick } from 'vue';

const props = defineProps({
    title: String,
    withCloseUI: Boolean
});
const emit = defineEmits(['close']);

const visible = defineModel();

const footerInAnimate = ref(false);
const closeBtnOutAnimate = ref(false);
const contentInAnimate = ref(false);

function closePopup() {
    closeBtnOutAnimate.value = true;
    setTimeout(() => {
        if (isSoundsOpen.value) {
            closeSound.currentTime = 0;
            closeSound.play();
        }
        visible.value = false;
        emit('close');
    }, 300);
}

watch(
    () => visible.value,
    async (newValue) => {
        if (newValue) {
            await nextTick(); // 等待 DOM 渲染完成
            closeBtnOutAnimate.value = false;

            // 重設 content, footer 動畫初始值
            contentInAnimate.value = false;
            footerInAnimate.value = false;

            setTimeout(() => {
                contentInAnimate.value = true;
                footerInAnimate.value = true;
            }, 50);
        } else {
            contentInAnimate.value = false;
            footerInAnimate.value = false;
        }
    }
);
</script>

<template>
    <Teleport to="body">
        <div
            v-show="visible"
            class="fixed inset-0 z-30 backdrop-blur-sm bg-gray-200/20"
            @click="closePopup"
        ></div>
        <Transition
            enter-active-class="animate__animated animate__zoomIn animate__faster"
            leave-active-class="animate__animated animate__zoomOut animate__faster"
        >
            <div
                v-if="visible"
                class="popup origin-center max-w-430 w-3/4 mx-auto fixed z-50 inset-0 m-auto h-fit"
            >
                <div class="relative mb-10">
                    <div
                        class="popup-header absolute -top-6 left-1/2 -translate-x-1/2 w-2/3 flex justify-center items-center"
                    >
                        <div
                            class="title-wrapper flex items-center justify-center"
                        >
                            <span class="font-black tracking-wider py-2">
                                {{ title }}
                            </span>
                        </div>
                    </div>
                </div>
                <slot name="content"></slot>
                <slot name="footer"></slot>
            </div>
        </Transition>
        <!-- 關閉按鈕 -->
        <Transition enter-active-class="animate__animated animate__fadeInUp">
            <div
                v-if="withCloseUI"
                v-show="footerInAnimate"
                class="close-footer w-full h-[80px] fixed bottom-0 left-0 flex justify-center items-center flex-row z-50"
            >
                <Transition
                    leave-active-class="animate__animated animate__bounceOut"
                >
                    <div
                        v-show="!closeBtnOutAnimate"
                        class="btn-close w-[48px] h-[48px] mt-0 mb-[16px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#f2f1f3] rounded-full"
                    >
                        <button type="button" @click="closePopup">
                            <X
                                :stroke-width="4"
                                class="w-[24px] h-[24px] text-[#7f3f02]"
                            />
                        </button>
                    </div>
                </Transition>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.content {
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
    border-image: url(@/assets/images/play-now/popup-frame.png) 50
        fill/38px/11px;
    background-color: #5c4264;
}

.popup-header {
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

    .btn-close {
        background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
        box-shadow:
            0 8px 16px 0 rgba(69, 34, 1, 0.32),
            inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
            inset 0 2px 1px 0 #fafafa;
        text-shadow: 1px 1px 0 #fff8e4;
    }
}
</style>
