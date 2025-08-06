<script setup>
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';
import { ChevronLeftIcon, X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import NotificationDot from '@/components/play-now/NotificationDot.vue';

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
    pageData: Object || null,
    isPlatinumVersion: {
        type: Boolean
    }
});

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-sm' : 'text-xl';
});

const emits = defineEmits(['close', 'openPopupMidair', 'emitParent']);

const openPopupMidair = (title, content, props) => {
    emits('openPopupMidair', title, content, props);
};

const { hasNewMail } = storeToRefs(useUserInfoStore());

function handleBack() {
    if (props.onBack && props.returnable) {
        backBtnOutAnimate.value = true;
        setTimeout(() => {
            backBtnOutAnimate.value = false;
            activeIndex.value = 0;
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
        v-if="isOpen && !isPlatinumVersion"
        class="w-full h-dvh fixed inset-0 z-30 flex flex-col items-center justify-center text-center left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.09)] backdrop-blur-[5px]"
    >
        <div class="max-w-430 w-full h-full">
            <div
                class="background w-[95vw] h-[93vh] max-w-[450px] rounded-3xl absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center flex flex-col items-top justify-top"
            >
                <!-- Popup 標題 -->
                <div
                    class="popup-header w-[90%] mx-auto mt-4 z-10 flex justify-center items-center flex-row text-sm font-extrabold mb-2"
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
                        class="relative h-[90px] w-full mx-auto flex justify-around items-center gap-2"
                        :style="{ marginTop: `${title ? '20px' : '0'}` }"
                    >
                        <div
                            v-for="(title, index) in titleComponent"
                            :key="index"
                            :class="{
                                active: index === activeIndex,
                                normal: index !== activeIndex
                            }"
                            class="hover: cursor-pointer whitespace-nowrap relative"
                            @click="setActiveIndex(index)"
                        >
                            <span class="text-white mt-2" :class="textClass">
                                {{ title }}
                            </span>
                            <NotificationDot
                                v-if="title === '信箱' && hasNewMail"
                                class="top-1 right-0"
                            />
                        </div>
                    </div>
                </div>

                <div class="py-4 scroll">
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
                    class="close-footer w-full max-w-inherit h-20 absolute bottom-0 mx-auto flex justify-center items-center"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-if="props.returnable && props.currentLevel > 1"
                            v-show="!backBtnOutAnimate"
                            class="btn-close font-extrabold w-32 h-12 mt-0 mb-4 mx-2 bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleBack">
                                <ChevronLeftIcon :class="'inline -ml-2 mb-1'" />
                                上一步
                            </button>
                        </div>
                    </Transition>
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-show="!closeBtnOutAnimate"
                            class="btn-close w-12 h-12 mt-0 mb-4 mx-2 bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleClose" class="">
                                <X
                                    :stroke-width="4"
                                    class="w-6 h-6 text-[#7f3f02]"
                                />
                            </button>
                        </div>
                    </Transition>
                </div>
            </Transition>
        </div>
    </div>
    <!-- 白金版 -->
    <div
        v-if="isOpen && isPlatinumVersion"
        class="w-full h-dvh fixed inset-0 z-30 flex flex-col items-center justify-center text-center left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.09)] backdrop-blur-[5px]"
    >
        <div class="max-w-430 w-full h-full">
            <div
                class="platinum-background w-[95vw] h-[93vh] max-w-[450px] rounded-3xl absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center flex flex-col items-top justify-top"
            >
                <!-- Popup 標題 -->
                <div
                    class="popup-header w-[90%] mx-auto mt-4 z-10 flex justify-center items-center flex-row text-sm font-extrabold mb-2"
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
                        class="relative h-[90px] w-full mx-auto flex justify-around items-center gap-2"
                        :style="{ marginTop: `${title ? '20px' : '0'}` }"
                    >
                        <div
                            v-for="(title, index) in titleComponent"
                            :key="index"
                            :class="{
                                active: index === activeIndex,
                                normal: index !== activeIndex
                            }"
                            class="hover: cursor-pointer whitespace-nowrap relative"
                            @click="setActiveIndex(index)"
                        >
                            <span class="text-white mt-2" :class="textClass">
                                {{ title }}
                            </span>
                            <NotificationDot
                                v-if="title === '信箱' && hasNewMail"
                                class="top-1 right-0"
                            />
                        </div>
                    </div>
                </div>

                <div class="py-4 scroll">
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
                    class="platinum-close-footer w-full max-w-inherit h-20 absolute bottom-0 mx-auto flex justify-center items-center"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-if="props.returnable && props.currentLevel > 1"
                            v-show="!backBtnOutAnimate"
                            class="platinum-btn-close font-extrabold w-32 h-12 mt-0 mb-4 mx-2 flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleBack">
                                <ChevronLeftIcon :class="'inline -ml-2 mb-1'" />
                                上一步
                            </button>
                        </div>
                    </Transition>
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-show="!closeBtnOutAnimate"
                            class="platinum-btn-close w-[60px] h-[60px] mt-0 mb-[70px] mx-2 flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleClose" class="">
                                <X
                                    :stroke-width="4"
                                    class="w-8 h-8 text-white"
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
::-webkit-scrollbar {
    display: none;
}
.background {
    border-image: url(@/assets/images/play-now/login-boarder.webp) 40 fill/ 24px;
    background-image: url(@/assets/images/play-now/login-boarder.webp);
    background-size: 100% 100%;
}

.platinum-background {
    border-image: url(@/assets/images/play-now/platinum-style-login-boarder.png)
        40 fill/ 24px;
    background-image: url(@/assets/images/play-now/platinum-style-login-boarder.png);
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
    position: relative;

    &::before {
        content: '';
        position: absolute;
        display: block;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0),
            #bc805d,
            rgba(255, 255, 255, 0)
        );
    }

    .normal {
        flex: 1 1;
        max-width: 120px;
    }

    .normal span {
        display: block;
        padding: 10px 5px;
        border-radius: 8px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        background-image: linear-gradient(to bottom, #c69f88, #b48069);
    }

    .active {
        flex: 1 1;
        max-width: 120px;
    }

    .active span {
        display: block;
        padding: 10px 5px;
        border-radius: 8px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        box-shadow:
            inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
        background-image: linear-gradient(to bottom, #4c2615, #ac692e);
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
.platinum-btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
</style>
