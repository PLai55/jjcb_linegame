<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { ChevronLeftIcon, X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';

const footerInAnimate = ref(false);
const closeBtnOutAnimate = ref(false);
const backBtnOutAnimate = ref(false);

const props = defineProps({
    isOpen: Boolean,
    returnable: Boolean,
    title: String,
    titleComponent: [String, Array, Object],
    contentComponent: Object,
    activeTab: Number,
    updateTitle: Function,
    openPopup: Function, // 單純開啟一個彈窗
    openPopupMidair: Function,
    setReturnable: Function,
    navigateToPage: Function, // 開啟可堆疊的彈窗，配合 onBack / currentLevel 使用，具有回到上一頁彈窗的功能
    onBack: Function,
    currentLevel: {
        type: Number,
        default: 1
    },
    pageData: Object || null
});

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-small' : 'text-medium';
});

const emits = defineEmits(['close', 'openPopupMidair', 'emitParent']);

const openPopupMidair = (title, content, props) => {
    emits('openPopupMidair', title, content, props);
};

function handleBack() {
    if (props.onBack && props.returnable) {
        backBtnOutAnimate.value = true;
        setTimeout(() => {
            backBtnOutAnimate.value = false;
            props.onBack();
        }, 300);
    }
}

function handleClose() {
    closeBtnOutAnimate.value = true;
    setTimeout(() => {
        if (isSoundsOpen.value) {
            closeSound.currentTime = 0;
            closeSound.play();
        }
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

            document.body.style.overflow = 'hidden'; // 禁止背景滾動
            document.body.style.position = 'fixed'; // 防止彈回滾動
            document.body.style.width = '100%'; // 避免滾動時造成頁面寬度變化
        } else {
            // 重設動畫初始值
            footerInAnimate.value = false;

            document.body.style.overflow = ''; // 恢復背景滾動
            document.body.style.position = '';
            document.body.style.width = '';
        }
    }
);
</script>

<template>
    <!-- Mask -->
    <div
        v-if="isOpen"
        class="w-full h-dvh fixed inset-0 z-20 flex flex-col items-center justify-center text-center left-[50%] translate-x-[-50%] bg-[rgba(0,0,0,0.09)] backdrop-blur-[5px]"
    >
        <div class="w-full h-full">
            <div
                class="background w-[90vw] h-full min-w-[340px] max-w-[400px] rounded-[24px] absolute bottom-0 left-[50%] transform translate-x-[-50%] text-center flex flex-col items-top justify-top"
            >
                <!-- Popup 標題 -->
                <div
                    class="popup-header w-[85%] mx-auto mt-4 z-10 flex justify-center items-center flex-row text-[14px] font-extrabold mb-2"
                >
                    <div
                        v-if="!isTitleArray"
                        class="absolute w-[70%] mt-6 flex justify-center items-center flex-row"
                    >
                        <div
                            v-if="typeof titleComponent === 'string'"
                            class="title-wrapper-single"
                        >
                            <span :class="textClass">
                                {{ titleComponent }}
                            </span>
                        </div>
                        <component
                            v-else-if="typeof titleComponent === 'object'"
                            :is="titleComponent"
                        />
                    </div>

                    <div
                        v-else-if="title"
                        class="absolute w-[70%] mt-6 flex justify-center items-center flex-row"
                    >
                        <div class="title-wrapper-single">
                            <span :class="'text-medium'">
                                {{ title }}
                            </span>
                        </div>
                    </div>

                    <div
                        v-if="isTitleArray"
                        class="relative header-box h-[90px] w-full mx-auto flex justify-center items-center flex-row gap-2"
                        :style="{ marginTop: `${title ? '20px' : '0'}` }"
                    >
                        <div
                            v-for="(title, index) in titleComponent"
                            :key="index"
                            :class="{
                                active: index === activeIndex,
                                normal: index !== activeIndex
                            }"
                            class="hover: cursor-pointer"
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

                <div class="py-4">
                    <!-- Popup 內容 -->
                    <component
                        :is="contentComponent"
                        :activeTabProp="activeIndex"
                        :updateTitle="props.updateTitle"
                        :openPopup="openPopup"
                        :navigateToPage="props.navigateToPage"
                        @openPopupMidair="openPopupMidair"
                        @close="handleClose"
                        @emitParent="
                            (name, ...args) => {
                                emits('emitParent', name, args);
                            }
                        "
                        :setReturnable="setReturnable"
                        :pageData="props.pageData"
                    ></component>
                </div>
            </div>

            <!-- 關閉按鈕 -->
            <Transition
                enter-active-class="animate__animated animate__fadeInUp"
            >
                <div
                    v-show="footerInAnimate"
                    class="close-footer w-full h-[80px] absolute bottom-0 left-0 flex justify-center items-center flex-row"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-if="props.returnable && props.currentLevel > 1"
                            v-show="!backBtnOutAnimate"
                            class="btn-close font-extrabold w-[120px] h-[48px] mt-0 mb-[16px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleBack">
                                <ChevronLeftIcon
                                    :class="'inline -ml-2 mb-[4px]'"
                                />
                                上一步
                            </button>
                        </div>
                    </Transition>
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-show="!closeBtnOutAnimate"
                            class="btn-close w-[48px] h-[48px] mt-0 mb-[16px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleClose" class="">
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

    .normal {
        flex: 1 1;
        max-width: 120px;
    }

    .normal span {
        display: block;
        padding: 10px 5px;
        border-radius: 100px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
            inset -2px -2px 1px 0 #68343f;
        background-color: #a55365;
    }

    .active {
        flex: 1 1;
        max-width: 120px;
    }

    .active span {
        display: block;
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
