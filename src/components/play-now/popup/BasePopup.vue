<script setup>
import { X } from 'lucide-vue-next';
import { closeSound, isSoundsOpen } from '@/utils/soundsManager';
import { ref, watch, nextTick, onMounted, computed, customRef } from 'vue';

const props = defineProps({
    title: String,
    withCloseUI: Boolean,
    isMaskClosable: {
        type: Boolean,
        default: true
    },
    customizedfn: {
        type: Function,
        default: null
    },
    isADPopup: {
        type: Boolean,
        default: false
    },
    isOfficialPopup: {
        type: Boolean,
        default: false
    }
});
const emit = defineEmits(['close', 'afterLeave', 'cancel']);
const isReportPopup = ref(false);
const visible = defineModel();

const reminderPopup = computed(() => props.title?.includes('溫馨'));
const largePopup = computed(() => !isReportPopup.value && props.withCloseUI);
const mediunPopup = computed(
    () => !isReportPopup.value && !props.withCloseUI && !reminderPopup.value
);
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

onMounted(() => {
    if (!props.title) return;
    isReportPopup.value =
        props.title.includes('報表') || props.title.includes('紀錄');
});
</script>

<template>
    <Teleport to="body">
        <!-- 白金版 -->
        <Transition name="fade" @after-leave="$emit('afterLeave')">
            <!--mask -->
            <div
                v-if="visible && !isMaskClosable"
                class="fixed inset-0 z-50 backdrop-blur-sm bg-gray-200/20 cant-close"
            ></div>
            <div
                v-else-if="visible && isMaskClosable"
                class="fixed inset-0 z-50 backdrop-blur-sm bg-gray-200/20"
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
                class="platinum-popup origin-center w-3/4 mx-auto fixed z-50 inset-0 py-3 pb-5 px-3"
                :class="{
                    'h-[95vh] mt-[5vh]': largePopup || isReportPopup,
                    'm-auto h-fit': mediunPopup || reminderPopup,
                    'max-w-450': !isOfficialPopup,
                    'max-w-[1024px]': isOfficialPopup
                }"
                :style="
                    isADPopup
                        ? { backgroundImage: 'none', borderImage: 'none' }
                        : {}
                "
            >
                <div class="flex justify-center my-4" v-if="title">
                    <div
                        class="platinum-popup-header w-2/3 flex justify-center items-center"
                    >
                        <div
                            class="platinum-title-wrapper flex gap-x-1 items-center justify-center"
                        >
                            <span
                                class="font-[#513225] tracking-wider py-2 font-[800] text-[20px]"
                            >
                                {{ title }}
                            </span>
                            <slot name="icon"></slot>
                        </div>
                    </div>
                </div>
                <div
                    class="flex flex-col justify-center pt-3"
                    :style="isADPopup ? { height: '100%' } : {}"
                >
                    <slot name="content"></slot>
                    <slot name="footer"></slot>
                </div>
            </div>
        </Transition>

        <Transition enter-active-class="animate__animated animate__fadeInUp">
            <div
                v-if="withCloseUI"
                v-show="footerInAnimate"
                class="close-footer w-full max-w-[450px] h-[50px] absolute bottom-0 flex justify-center items-center z-50 mx-auto"
            >
                <Transition
                    leave-active-class="animate__animated animate__bounceOut"
                >
                    <div
                        v-show="!closeBtnOutAnimate"
                        class="platinum-btn-close w-[45px] h-[45px] mb-[40px] mx-auto flex justify-center items-center flex-row text-[#f2f1f3] rounded-full"
                    >
                        <button
                            type="button"
                            @click="() => customizedfn(closePopup)"
                            v-if="customizedfn"
                        >
                            <X :stroke-width="4" class="w-6 h-6 text-white" />
                        </button>
                        <button type="button" @click="closePopup" v-else>
                            <X :stroke-width="4" class="w-6 h-6 text-white" />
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
    border-image: url(@/assets/images/play-now/platinum-popup-frame.webp) 50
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
    width: 95%;
    border-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp)
        40 fill/ 24px;
    background-image: url(@/assets/images/play-now/platinum-style-login-boarder.webp);
    background-size: 100% 100%;
}
.platinum-popup-header {
    width: 270px;
    background-image: linear-gradient(to left, #fdfbf900, #ffe7c2, #fdfbf900);
}

.platinum-btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
.close-footer {
    width: 450px;
    left: calc(50% - 225px);
}

@media screen and (max-width: 460px) {
    .close-footer {
        width: 100%;
        left: 0%;
    }
}
</style>
