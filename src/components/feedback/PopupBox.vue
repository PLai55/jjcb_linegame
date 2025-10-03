<script setup>
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound,
    menuBtnSound,
    subMenuBtnSound
} from '@/utils/soundsManager';
import { ChevronLeftIcon, X } from 'lucide-vue-next';
import { computed, onMounted, ref, watch, nextTick } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import NotificationDot from '@/components/play-now/NotificationDot.vue';
import { useFriendStore } from '@/stores/useFriendStore';

const footerInAnimate = ref(false);
const closeBtnOutAnimate = ref(false);
const backBtnOutAnimate = ref(null);
const { newFriendList } = storeToRefs(useFriendStore());
const props = defineProps({
    isOpen: Boolean,
    returnable: Boolean,
    title: String,
    titleComponent: [String, Array, Object],
    contentComponent: Object,
    activeTab: {
        type: Number,
        default: 0
    },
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

const emits = defineEmits(['close', 'openPopupMidair', 'emitParent']);
const { hasNewMail } = storeToRefs(useUserInfoStore());
const isFullHeightPopup = ref(null);
const isTitleArray = computed(() => Array.isArray(props.titleComponent));
const activeIndex = ref(props.activeTab ?? 0);
const textClass = computed(() => {
    return Array.isArray(props.titleComponent) ? 'text-sm' : 'text-xl';
});

const openPopupMidair = (title, content, props) => {
    emits('openPopupMidair', title, content, props);
};

const handleBack = () => {
    if (props.onBack && props.returnable) {
        backBtnOutAnimate.value = true;
        setSound(normalBtnSound, isSoundsOpen);
        setTimeout(() => {
            backBtnOutAnimate.value = false;
            activeIndex.value = 0;
            props.onBack();
        }, 300);
    }
};

function handleClose() {
    closeBtnOutAnimate.value = true;
    setSound(closeSound, isSoundsOpen);
    setTimeout(() => {
        closeBtnOutAnimate.value = false;
        activeIndex.value = props.activeTab;
        emits('close');
    }, 300);
}

watch(
    () => props.activeTab,
    (newVal) => {
        activeIndex.value = newVal;
    }
);
watch(
    () => props.currentLevel,
    (newVal) => {
        if (newVal !== 1 && props.titleComponent !== '聊天') {
            activeIndex.value = 0;
        }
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

watch(
    () => props.titleComponent,
    (newVal) => {
        !isTitleArray.value
            ? (isFullHeightPopup.value =
                  newVal?.includes('贈禮') ||
                  newVal?.includes('商城') ||
                  newVal?.includes('聊天'))
            : (isFullHeightPopup.value = newVal[0].includes('排行榜'));
    }
);

watch(
    () => activeIndex.value,
    (newVal) => {
        if (newVal === undefined) activeIndex.value = props.activeTab;
    }
);
</script>

<template>
    <div
        v-if="isOpen"
        class="w-full h-dvh fixed inset-0 z-30 flex flex-col items-center justify-center text-center left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.09)] backdrop-blur-[5px]"
    >
        <div class="max-w-450 w-full h-full relative">
            <div
                class="platinum-background w-[97vw] max-w-[450px] rounded-[10px] absolute bottom-3 left-1/2 transform -translate-x-1/2 text-center flex flex-col items-top justify-top"
                :class="{
                    'h-[99vh]': isFullHeightPopup,
                    'h-[93vh]': !isFullHeightPopup
                }"
            >
                <!-- Popup 標題 -->
                <div
                    class="platinum-popup-header w-[90%] mx-auto mt-4 z-10 flex justify-center items-center flex-row text-sm font-extrabold"
                    :class="{
                        'platinum-first-popup-header': activeIndex === 0
                    }"
                >
                    <div
                        v-if="!isTitleArray"
                        class="w-[70%] mt-1 flex justify-center items-center flex-row"
                    >
                        <div
                            v-if="typeof titleComponent === 'string'"
                            class="title-wrapper-single"
                        >
                            <span :class="textClass" class="text-[#513225]">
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
                        class="relative h-[40px] w-full mx-auto flex justify-around items-center gap-2 mb-4"
                        :style="{
                            marginTop: `${title || titleComponent[0].includes('公會') || titleComponent[0].includes('最後') ? '20px' : '0px'}`
                        }"
                    >
                        <div
                            v-for="(title, index) in titleComponent"
                            :key="index"
                            :class="{
                                active: index === activeIndex,
                                normal: index !== activeIndex
                            }"
                            class="hover: cursor-pointer whitespace-nowrap relative z-0 mt-2"
                            @click="setActiveIndex(index)"
                        >
                            <span class="text-white" :class="textClass">
                                {{ title }}
                            </span>
                            <NotificationDot
                                v-if="
                                    (title === '信箱' && hasNewMail) ||
                                    (title === '好友' &&
                                        newFriendList.length !== 0)
                                "
                                class="-top-[0.2rem] -right-1"
                            />
                        </div>
                    </div>
                </div>

                <div class="scroll">
                    <!-- Popup 內容 -->
                    <component
                        v-if="contentComponent"
                        :is="contentComponent"
                        :activeTabProp="activeIndex"
                        :updateTitle="props.updateTitle"
                        :openPopup="openPopup"
                        :navigateToPage="props.navigateToPage"
                        @openPopupMidair="openPopupMidair"
                        @close="handleClose"
                        @getActivedTab="(index) => (activeIndex = index)"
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
                    class="platinum-close-footer w-full max-w-[450px] h-[50px] absolute bottom-0 flex justify-center items-center"
                >
                    <Transition
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div
                            v-if="props.returnable && props.currentLevel > 1"
                            v-show="!backBtnOutAnimate"
                            class="platinum-btn-close font-extrabold w-32 text-white h-12 mt-5 mb-[60px] mx-10 flex justify-center items-center flex-row rounded-full"
                        >
                            <button
                                @click="handleBack"
                                :disabled="backBtnOutAnimate"
                            >
                                <ChevronLeftIcon
                                    :class="'inline -ml-2 mb-1 text-white'"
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
                            class="platinum-btn-close w-[45px] h-[45px] mt-3 mb-[55px] mx-10 flex justify-center items-center flex-row text-[#452201] rounded-full"
                        >
                            <button @click="handleClose" class="">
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
::-webkit-scrollbar {
    display: none;
}

.platinum-background {
    border-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp)
        40 fill/ 24px;
    background-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp);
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

.popup-header,
.platinum-popup-header {
    background-size: 100% 100%;
    position: relative;

    .normal {
        flex: 1 1;
        max-width: 120px;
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
        background-color: #4b2b31;
    }

    .title-wrapper-single {
        flex: 1 1;
        display: block;
        background-image: linear-gradient(
            to left,
            #fdfbf900,
            #ffe7c2,
            #fdfbf900
        );
        border-radius: 100px;
        white-space: nowrap;
        position: relative;
        padding: 8px;
    }
}
/* 白金版 */
.platinum-btn-close,
.btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}

.platinum-popup-header,
.popup-header {
    .normal,
    .active {
        span {
            box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);
        }
    }
    .normal span {
        background-image: linear-gradient(to bottom, #c69f88, #b48069);
        display: block;
        padding: 10px 5px;
        border-radius: 8px;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
    }

    .active span {
        background-image: linear-gradient(to bottom, #4c2615, #ac692e);
    }
}
</style>
