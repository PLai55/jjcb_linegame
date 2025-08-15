<script setup>
import { X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';
import { ref, watch, nextTick } from 'vue';

const props = defineProps({
    title: String,
    withCloseUI: Boolean
});
const emit = defineEmits(['close', 'afterLeave']);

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
    }, 300);
    emit('close');
}

watch(
    () => visible.value,
    async (newValue) => {
        if (newValue) {
            await nextTick();
            closeBtnOutAnimate.value = false;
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
        <!-- 白金版 -->
        <Transition name="fade" @after-leave="$emit('afterLeave')">
            <div
                v-if="visible"
                class="fixed inset-0 z-30 backdrop-blur-sm bg-gray-200/20"
                @click="closePopup"
            ></div>
        </Transition>

        <Transition
            enter-active-class="animate__animated animate__zoomIn animate__faster"
            leave-active-class="animate__animated animate__zoomOut animate__faster"
            @after-leave="$emit('afterLeave')"
        >
            <div
                v-if="visible"
                class="platinum-popup origin-center max-w-430 w-3/4 mx-auto fixed z-50 inset-0 h-fit m-auto py-3"
            >
                <div class="flex justify-center my-5">
                    <div
                        class="platinum-popup-header w-2/3 flex justify-center items-center"
                    >
                        <div
                            class="platinum-title-wrapper flex gap-x-1 items-center justify-center"
                        >
                            <span
                                class="font-[#513225] tracking-wider py-2 font-semibold text-[20px]"
                            >
                                {{ title }}
                            </span>
                            <slot name="icon"></slot>
                        </div>
                    </div>
                </div>
                <div class="h-fit max-h-[80dvh] overflow-y-auto">
                    <slot name="content"></slot>
                    <slot name="footer"></slot>
                </div>
            </div>
        </Transition>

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
                        class="platinum-btn-close w-[60px] h-[60px] mt-0 mb-[70px] mx-2 flex justify-center items-center flex-row text-[#f2f1f3] rounded-full"
                    >
                        <button type="button" @click="closePopup">
                            <X :stroke-width="4" class="w-8 h-8 text-white" />
                        </button>
                    </div>
                </Transition>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
/* .popup *::-webkit-scrollbar {
    display: none;
} */
/* 背景淡入淡出 */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* 進場動畫 */
.popup {
    width: 90%;
    border-image: url(@/assets/images/play-now/platinum-popup-frame.png) 50
        fill/38px/11px;
}

.popup-header .normal {
    flex: 1 1;
    max-width: 120px;
}

.popup-header .normal span {
    padding: 10px 20px;
    height: 28px;
    border-radius: 100px;
    box-shadow:
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
        inset -2px -2px 1px 0 #56405b;
    background-color: #8a6691;
}

.popup-header .active {
    flex: 1 1;
    max-width: 120px;
}

.popup-header .active span {
    height: 28px;
    padding: 10px 20px;
    border-radius: 100px;
    box-shadow:
        inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
        inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
    background-color: #413243;
}

.popup-header .title-wrapper {
    flex: 1 1;
    background-color: #935eaa;
    border-radius: 100px;
}

.popup-header .title-wrapper span {
    background: linear-gradient(0deg, #e7c761 0%, #ffffff 100%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    white-space: nowrap;
}

.popup-header .title-wrapper::after {
    content: '';
    position: absolute;
    width: 98%;
    height: 94%;
    border-radius: 1000px;
    border-color: #da90b7;
    border-width: 1px;
}

/* 白金版 */

.platinum-popup {
    width: 90%;
    border-image: url(@/assets/images/play-now/platinum-popup-frame.png) 50
        fill/38px/11px;
}
.platinum-popup-header {
    width: 270px;
    background-image: linear-gradient(90deg, #fdfbf9, #ffe7c2, #fdfbf9);
}

.platinum-btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
</style>
