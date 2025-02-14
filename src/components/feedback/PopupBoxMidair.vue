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
    activeTab: {
        type: Number,
        default: 0
    },
    withCloseUI: {
        type: Boolean,
        default: true
    },
    contentProps: Object
});

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-small' : 'text-medium';
});

const emits = defineEmits(['close', 'openPopupMidair']);

const openPopupMidair = (title, content, props) => {
    emits('openPopupMidair', title, content, props);
};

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
const hasTitle = computed(
    () => isTitleArray && props.titleComponent.length === 4
);
const titleComponentComputed = computed(() => {
    if (hasTitle) {
        return props.titleComponent.slice(1, 4);
    } else {
        return props.titleComponent;
    }
});
// console.log('titleComponentComputed', titleComponentComputed);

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

            document.body.style.overflow = 'hidden'; // 禁止背景滾動
            document.body.style.position = 'fixed'; // 防止彈回滾動
            document.body.style.width = '100%'; // 避免滾動時造成頁面寬度變化
        } else {
            // 重設 content, footer 動畫初始值
            contentInAnimate.value = false;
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
        class="max-w-inherit w-full h-full z-30 fixed top-0 left-0 right-0 bottom-0 m-auto flex flex-col items-center justify-center text-center backdrop-blur-[5px] bg-[rgba(69,34,1,0.16)] text-gray-200"
    >
        <div class="w-full h-full m-auto relative">
            <Transition enter-active-class="animate__animated animate__zoomIn">
                <div
                    v-show="contentInAnimate"
                    :class="`popup w-[83%] h-fit min-w-[340px] max-w-[430px] bg-[#5c4264] p-2 ${titleComponent ? 'pt-5 pb-5' : ''}  `"
                >
                    <!-- Popup 標題 -->
                    <div v-if="titleComponent" class="popup-header">
                        <div
                            v-if="!isTitleArray"
                            class="header-box w-[70%] mx-auto flex justify-center items-center flex-row absolute left-[50%] top-[-22px] z-10 transform translate-x-[-50%] translate-y-[0] rounded-full"
                        >
                            <div class="title-wrapper p-5">
                                <span
                                    class="font-black tracking-wider"
                                    :class="textClass"
                                >
                                    {{ titleComponent }}
                                </span>
                            </div>
                        </div>
                        <div
                            v-else-if="titleComponentComputed"
                            class="header-box w-[70%] mx-auto flex justify-center items-center flex-row absolute left-[50%] top-[-22px] z-10 transform translate-x-[-50%] translate-y-[0] rounded-full"
                        >
                            <div class="title-wrapper p-5">
                                <span
                                    class="font-black tracking-wider"
                                    :class="textClass"
                                >
                                    {{ titleComponent[0] }}
                                </span>
                            </div>
                        </div>

                        <div
                            v-if="isTitleArray"
                            class="relative header-box mx-auto flex justify-center items-center flex-row gap-2 py-2"
                            :class="`${hasTitle ? 'pt-4' : ''}`"
                        >
                            <div
                                v-for="(title, index) in titleComponentComputed"
                                :key="index"
                                :class="{
                                    active: index === activeIndex,
                                    normal: index !== activeIndex
                                }"
                                class="hover: cursor-pointer"
                                @click="setActiveIndex(index)"
                            >
                                <span class="text-[#fff8e4] text-[13px]">
                                    {{ title }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div
                        class="content max-h-[70vh] overflow-y-auto overflow-x-hidden"
                    >
                        <component
                            v-bind="contentProps"
                            :is="contentComponent"
                            :activeTabProp="activeIndex"
                            @openPopupMidair="openPopupMidair"
                            @close="closePopup"
                        />
                    </div>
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
    display: inline-block;
    position: relative;
    margin: 0 auto;
    top: 50%;
    transform: translateY(-55%);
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
        height: 28px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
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
