<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';

const footerInAnimate = ref(false);
const closeBtnOutAnimate = ref(false);
const contentInAnimate = ref(false);

const props = defineProps({
    isOpen: Boolean,
    titleComponent: [String, Array],
    contentComponent: Object,
    activeTab: Number,
    withCloseUI: {
        type: Boolean,
        default: true
    }
});

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-small' : 'text-medium';
});

const emits = defineEmits(['close']);

function closePopup() {
    closeBtnOutAnimate.value = true;

    setTimeout(() => {
        if (isSoundsOpen.value) {
            closeSound.currentTime = 0;
            closeSound.play();
        }

        activeIndex.value = props.activeTab;
        emits('close');
    }, 300);
}

const isTitleArray = computed(() => Array.isArray(props.titleComponent));

const activeIndex = ref(props.activeTab);

watch(
    () => props.activeTab,
    (newVal) => {
        activeIndex.value = newVal;
    }
);

function setActiveIndex(index) {
    activeIndex.value = index;
}

// 監聽 isOpen 屬性的變化
watch(
    () => props.isOpen,
    (newValue) => {
        if (newValue) {
            // 重設 close btn 動畫初始值
            closeBtnOutAnimate.value = false;

            // 重設 content, footer 動畫初始值
            contentInAnimate.value = false;
            footerInAnimate.value = false;

            setTimeout(() => {
                contentInAnimate.value = true;
                footerInAnimate.value = true;
            }, 50);
        } else {
            // 重設 content, footer 動畫初始值
            contentInAnimate.value = false;
            footerInAnimate.value = false;
        }
    }
);
</script>

<template>
    <!-- Mask -->
    <div
        v-if="isOpen"
        class="max-w-[430px] w-full h-full z-100 fixed top-0 left-0 right-0 bottom-0 m-auto flex flex-col items-center justify-center text-center backdrop-blur-[5px] bg-[rgba(69,34,1,0.16)]"
    >
        <div class="w-full h-full m-auto relative">
            <Transition enter-active-class="animate__animated animate__zoomIn">
                <div
                    v-show="contentInAnimate"
                    class="popup w-[83%] h-fit min-w-[340px] max-w-[430px] bg-[#5c4264]"
                >
                    <!-- Popup 標題 -->
                    <div
                        class="popup-header w-[70%] h-[45px] absolute left-[50%] top-[-25px] z-10 transform translate-x-[-50%] translate-y-[0] rounded-full flex justify-center items-center flex-row font-extrabold overflow-hidden font-stretch-90 bg-[#935eaa]"
                    >
                        <div
                            v-if="!isTitleArray"
                            class="header-box w-[70%] mx-auto flex justify-center items-center flex-row"
                        >
                            <div class="title-wrapper">
                                <span
                                    class="font-black tracking-wider"
                                    :class="textClass"
                                >
                                    {{ titleComponent }}
                                </span>
                            </div>
                        </div>

                        <div
                            v-else
                            class="header-box w-[70%] mb-0 mx-auto flex justify-center items-center flex-row"
                        >
                            <div
                                v-for="(title, index) in titleComponent"
                                :key="index"
                                :class="{ active: index === activeIndex }"
                                class="title-wrapper hover: cursor-pointer"
                                @click="setActiveIndex(index)"
                            >
                                <span class="text-[#fff8e4]" :class="textClass">
                                    {{ title }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <component
                        :is="contentComponent"
                        :activeTabProp="activeIndex"
                        class="min-h-fit text-[#faf9fa]"
                    />
                </div>
            </Transition>

            <!-- 關閉按鈕 -->
            <Transition
                enter-active-class="animate__animated animate__fadeInUp"
            >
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
                            <button @click="closePopup">
                                <X
                                    :stroke-width="4"
                                    class="w-[24px] h-[24px] text-[#f2f1f3]"
                                />
                            </button>
                        </div>
                    </Transition>
                </div>
            </Transition>
        </div>
    </div>
</template>

<style scoped>
.popup {
    border-image: url(@/assets/images/play-now/popup-frame.png) 50 fill/38px/8px;
    position: relative;
    margin: 0 auto;
    top: 50%;
    transform: translateY(-50%);
}
.popup-header {
    background-size: 100% 100%;

    .active span {
        height: 28px;
        border-radius: 100px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            3px 8px 16px 0 rgba(255, 248, 228, 0.16),
            1px 1px 2px 0 rgba(255, 248, 228, 0.32),
            inset 1px 2px 4px 0 rgba(69, 34, 1, 0.24);
        background-color: rgba(69, 34, 1, 0.16);
    }

    &::after {
        content: '';
        position: absolute;
        width: 98%;
        height: 94%;
        border-radius: 1000px;
        border-color: #da90b7;
        border-width: 1px;
    }

    .title-wrapper {
        flex: 1 1;
        height: 28px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        background: linear-gradient(0deg, #e7c761 0%, #ffffff 100%);
        background-clip: text;
        -webkit-text-fill-color: transparent;
        white-space: nowrap;
        position: relative;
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
