<script setup>
import {
    closeSound,
    isSoundsOpen,
    setSound,
    subMenuBtnSound
} from '@/utils/soundsManager';
import { X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';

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

const isGiftReminder = ref(null);

const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-sm' : 'text-xl';
});

const emits = defineEmits(['close', 'openPopupMidair']);

const openPopupMidair = (title, content, props) => {
    emits('openPopupMidair', title, content, props);
};

function closePopup() {
    closeBtnOutAnimate.value = true;
    setSound(closeSound, isSoundsOpen);
    setTimeout(() => {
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
    setSound(subMenuBtnSound, isSoundsOpen);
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

watch(
    () => props.titleComponent,
    (newVal) => {
        isGiftReminder.value = isTitleArray.value
            ? newVal[0].includes('贈禮')
            : newVal.includes('贈禮');
    }
);
</script>

<template>
    <div
        v-if="isOpen"
        class="w-full h-dvh fixed inset-0 z-30 m-auto flex flex-col items-center justify-center text-center backdrop-blur-[5px] bg-[rgba(69,34,1,0.16)] text-gray-200"
    >
        <div class="max-w-430 w-full h-full m-auto relative">
            <Transition enter-active-class="animate__animated animate__zoomIn">
                <div
                    v-show="contentInAnimate"
                    :class="`popup w-[95%] h-fit max-w-[430px] p-2 ${titleComponent ? 'pt-5 pb-5' : ''}  `"
                >
                    <!-- Popup 標題 -->
                    <div v-if="titleComponent" class="popup-header">
                        <div
                            v-if="!isTitleArray"
                            class="header-box w-[70%] mx-auto flex justify-center items-center flex-row my-2"
                        >
                            <div class="title-wrapper p-5">
                                <span
                                    class="font-black tracking-wider texr-xl"
                                    :class="textClass"
                                >
                                    {{ titleComponent }}
                                </span>
                            </div>
                        </div>
                        <div
                            v-else-if="titleComponentComputed"
                            class="header-box w-[70%] mx-auto flex justify-center items-center flex-row rounded-full mb-4 mt-2"
                        >
                            <div class="title-wrapper p-5">
                                <span
                                    class="text-xl tracking-wider font-bold"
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
                        class="content overflow-auto pt-3"
                        :class="{
                            'h-[50vh]': isGiftReminder,
                            'h-auto': !isGiftReminder
                        }"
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
                    class="close-footer w-full max-w-inherit h-[60px] absolute bottom-0 mx-auto flex justify-center items-center"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-show="!closeBtnOutAnimate"
                            class="btn-close w-[50px] h-[50px] mt-5 mb-[55px] mx-10 flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="closePopup">
                                <X
                                    :stroke-width="4"
                                    class="w-6 h-6 text-white"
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
    max-height: 70vh;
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
        display: none;
    }
}

.popup {
    border-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp)
        40 fill/ 24px;
    background-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp);
    background-size: 100% 100%;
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
        padding: 10px 30px;
        height: 28px;
        border-radius: 8px;
        box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);
        background-image: linear-gradient(to bottom, #c69f88, #b48069);
    }

    .active {
        flex: 1 1;
        max-width: 120px;
    }

    .active span {
        padding: 10px 30px;
        border-radius: 8px;
        box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);
        background-image: linear-gradient(to bottom, #4c2615, #ac692e);
    }

    .title-wrapper {
        flex: 1 1;
        height: 28px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        background-image: linear-gradient(
            to right,
            #fbf7f200 0%,
            #ffd889 50%,
            #fbf7f200 100%
        );
        border-radius: 100px;
        span {
            color: #513225;
        }
    }
}
.btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
</style>
