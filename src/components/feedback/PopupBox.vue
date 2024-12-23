<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';
import background from '@/assets/images/play-now/login-board.png';

const footerInAnimate = ref(false);
const closeBtnOutAnimate = ref(false);

const props = defineProps({
    isOpen: Boolean,
    titleComponent: [String, Array],
    contentComponent: Object,
    activeTab: Number,
    updateTitle: Function
});

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-small' : 'text-medium';
});

const emits = defineEmits(['close']);

function closePopup() {
    // 觸發 leave 動畫
    closeBtnOutAnimate.value = true;

    setTimeout(() => {
        if (isSoundsOpen.value) {
            closeSound.currentTime = 0;
            closeSound.play();
        }

        // 關閉前，重設動畫初始值
        closeBtnOutAnimate.value = false;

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
            // 重設動畫初始值
            footerInAnimate.value = false;
            setTimeout(() => {
                // 觸發 entry 動畫，footer 滑入
                footerInAnimate.value = true;
            }, 30);
        } else {
            // 重設動畫初始值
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
            <div
                class="background w-[92.5%] h-[92%] min-w-[340px] max-w-[430px] rounded-[24px] absolute bottom-0 left-[50%] transform translate-x-[-50%] text-center flex flex-col items-top justify-top"
            >
                <!-- Popup 標題 -->
                <div
                    class="popup-header w-full mt-3 z-10 flex justify-center items-center flex-row text-[14px] font-extrabold overflow-hidden mb-8"
                >
                    <div
                        v-if="!isTitleArray"
                        class="absolute top-[-20px] w-[70%] flex justify-center items-center flex-row"
                    >
                        <div class="title-wrapper-single">
                            <span :class="textClass">
                                {{ titleComponent }}
                            </span>
                        </div>
                    </div>

                    <div
                        v-else
                        class="relative header-box h-[90px] w-[70%] mx-auto flex justify-center items-center flex-row gap-8"
                    >
                        <div
                            v-for="(title, index) in titleComponent"
                            :key="index"
                            :class="{
                                active: index === activeIndex,
                                normal: index !== activeIndex
                            }"
                            class="title-wrapper hover: cursor-pointer"
                            @click="setActiveIndex(index)"
                        >
                            <span
                                class="text-[#fff8e4] mt-[8px]"
                                :class="textClass"
                            >
                                {{ title }}
                            </span>
                        </div>
                        <div class="divider absolute bottom-0" />
                    </div>
                </div>

                <!-- Popup 內容 -->
                <component
                    :is="contentComponent"
                    :activeTabProp="activeIndex"
                    :updateTitle="props.updateTitle"
                ></component>
            </div>

            <!-- 關閉按鈕 -->
            <Transition
                enter-active-class="animate__animated animate__fadeInUp"
            >
                <div
                    v-show="footerInAnimate"
                    class="close-footer w-full h-[80px] fixed bottom-0 left-0 z-10 flex justify-center items-center flex-row"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-show="!closeBtnOutAnimate"
                            class="btn-close w-[48px] h-[48px] mt-0 mb-[16px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="closePopup" class="">
                                <X
                                    :stroke-width="4"
                                    class="w-[24px] h-[24px] text-[#7f3f02]"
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
.background {
    border-image: url(@/assets/images/play-now/login-board.png) 40 fill/ 24px;
    background-image: url(@/assets/images/play-now/login-board.png);
    background-size: 100% 100%;
}

.divider {
    height: 1px;
    width: 100%;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0),
        #bc805d,
        rgba(255, 255, 255, 0)
    );
}

.popup-header {
    background-size: 100% 100%;

    .normal span {
        display: block;
        min-width: 120px;
        padding: 10px 5px;
        border-radius: 100px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
            inset -2px -2px 1px 0 #68343f;
        background-color: #a55365;
    }

    .active span {
        display: block;
        min-width: 120px;
        padding: 10px 5px;
        border-radius: 100px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
        background-color: #4b2b31;
    }

    .title-wrapper-single {
        flex: 1 1;
        display: block;
        background-color: #bd5079;
        border-radius: 100px;
        white-space: nowrap;
        position: relative;
        padding: 12px;

        span {
            font-weight: 800;
            background-image: linear-gradient(0deg, #f2c511, #dde6e8);
            background-clip: text;
            -webkit-text-fill-color: transparent !important;
            color: transparent !important;
        }

        &::before {
            content: '';
            position: absolute;
            display: block;
            bottom: 50%;
            left: 50%;
            transform: translate(-50%, 50%);
            width: calc(100% - 4px);
            height: calc(100% - 4px);

            border-radius: 100px;
            border-color: #d59860;
            border-width: 1px;
        }

        &&:after {
            content: '';
            position: absolute;
            display: block;
            bottom: 50%;
            left: 50%;
            transform: translate(-50%, 50%);
            width: calc(100% - 4px);
            height: calc(100% - 4px);

            border-radius: 100px;
            border-color: #eed3dc;
            border-width: 1px;
            mask-image: linear-gradient(90deg, #ffffff00 0%, #ffffff 100%);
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
