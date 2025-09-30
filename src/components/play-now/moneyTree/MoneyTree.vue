<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { X } from 'lucide-vue-next';
import { computed, reactive, ref, watch } from 'vue';
import { Vue3Lottie } from 'vue3-lottie';
import giftOpen from '@/assets/data/giftOpen.json';
import { useCountdown } from '@/composables/useCountdown';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';
const emit = defineEmits(['receive', 'afterLeave', 'close']);
const props = defineProps({
    reminderTime: Number
});

const { formatTime, reset } = useCountdown();

const giftImages = reactive([
    {
        src: new URL(
            '@/assets/images/play-now/event/gift1.webp',
            import.meta.url
        ),
        style: 'absolute max-w-20 top-1/3 left-10'
    },
    {
        src: new URL(
            '@/assets/images/play-now/event/gift2.webp',
            import.meta.url
        ),
        style: 'absolute max-w-20 top-1/4 right-10'
    },
    {
        src: new URL(
            '@/assets/images/play-now/event/gift3.webp',
            import.meta.url
        ),
        style: 'absolute max-w-20 top-28 left-1/2 -translate-x-1/2'
    }
]);

const isOpen = defineModel();

const isCanReceive = computed(() => {
    return props.reminderTime <= 0;
});

const bgShow = ref(false);
const isSelect = ref(false);
const isSelectGift = computed(() =>
    bgShow.value ? 'cursor-pointer hover:scale-125 transition-transform' : ''
);

function playAnimation() {
    setSound(normalBtnSound, isSoundsOpen);
    bgShow.value = true;
}

function selectGift() {
    setSound(isSelect.value ? normalBtnSound : closeSound, isSoundsOpen);
    if (!bgShow.value) return;
    // 隱藏禮物圖片
    giftImages.forEach((img) => {
        img.style = 'hidden';
    });
    // 禮物動畫

    isSelect.value = true;
}

function closePopup() {
    emit('close');
}

function getGift() {
    emit('receive');
}

watch(
    () => isOpen.value,
    (newValue) => {
        if (newValue) {
            reset(props.reminderTime);
        }
    }
);
</script>
<template>
    <Teleport to="body">
        <div
            v-if="isOpen"
            class="w-full fixed inset-0 backdrop-blur-sm z-20"
        ></div>
        <Transition
            appear
            enter-active-class="animate__animated animate__zoomIn animate__faster"
            leave-active-class="animate__animated animate__zoomOut animate__faster"
            @after-leave="emit('afterLeave')"
        >
            <div
                v-if="isOpen"
                class="max-w-430 mx-auto fixed inset-0 z-30 flex flex-col items-center w-full h-full"
            >
                <div class="h-full w-full px-4 pt-8">
                    <div class="bg h-full w-full rounded-2xl relative">
                        <div
                            class="bg-tree bg-cover bg-center grid h-full w-full will-change-transform"
                        >
                            <!-- 漸變背景 -->
                            <Transition
                                enter-active-class="transition-all duration-1000"
                                enter-from-class="opacity-0 bg-opacity-0"
                                enter-to-class="opacity-100 bg-opacity-80"
                                leave-active-class="transition-all duration-1000"
                                leave-from-class="opacity-100 bg-opacity-80"
                                leave-to-class="opacity-0 bg-opacity-0"
                            >
                                <div
                                    v-if="bgShow"
                                    class="absolute bg-gray-900/80 w-full h-full"
                                ></div>
                            </Transition>
                            <!-- 標頭 -->
                            <img
                                src="@/assets/images/play-now/event/tree-title.webp"
                                alt=""
                                class="-translate-y-8"
                            />
                            <!-- 禮物 -->
                            <img
                                v-for="(img, index) in giftImages"
                                :key="`giftImage__${index}`"
                                :src="img.src"
                                alt=""
                                :class="`${img.style} ${isSelectGift}`"
                                style="filter: drop-shadow(0 0 1rem white)"
                                @click="selectGift"
                            />
                            <!-- 底部 -->
                            <div class="px-4 pb-10 mt-auto">
                                <div
                                    class="w-full h-28 bg-gray-500/40 backdrop-blur-sm rounded-2xl items-center py-4"
                                >
                                    <div
                                        v-if="isCanReceive && !bgShow"
                                        class="flex flex-col gap-y-2 items-center"
                                    >
                                        <span
                                            class="text-white tracking-widest text-center"
                                        >
                                            可領取獎勵
                                        </span>
                                        <GenericBtn
                                            :size="'small'"
                                            :color="'newLightGreen'"
                                            :is-border-exist="true"
                                            :text="'領取'"
                                            @click="playAnimation"
                                            :btn-fn="() => {}"
                                        />
                                    </div>
                                    <div
                                        v-else-if="bgShow"
                                        class="flex justify-center items-center w-full h-full"
                                    >
                                        <span class="text-white text-center">
                                            請選擇一個禮物盒，獲得您的驚喜獎勵！
                                        </span>
                                    </div>
                                    <div
                                        v-else
                                        class="flex flex-col gap-y-2 items-center"
                                    >
                                        <span
                                            class="text-white tracking-widest text-center"
                                        >
                                            下次領獎倒數
                                        </span>
                                        <span
                                            class="text-3xl font-bold"
                                            style="
                                                color: #e75050;
                                                -webkit-text-stroke: 1px #ffa7a6;
                                            "
                                        >
                                            {{ formatTime }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <!-- 動畫 -->
                            <Vue3Lottie
                                v-if="isSelect"
                                class="absolute"
                                :speed="0.7"
                                :loop="1"
                                :delay="500"
                                :animation-data="giftOpen"
                                @on-complete="getGift"
                            />
                        </div>
                    </div>
                </div>
                <div
                    class="close-footer w-full h-[80px] flex justify-center items-center"
                >
                    <div
                        class="btn-close w-[48px] h-[48px] mt-0 mb-[30px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                    >
                        <button type="button" @click="closePopup">
                            <X
                                :stroke-width="4"
                                :size="24"
                                class="w-8 h-8 text-white"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
<style scoped>
.bg {
    background-image: url(@/assets/images/play-now/event/bg.webp);
    background-size: 100% 100%;
}
.bg-tree {
    background-image: url(@/assets/images/play-now/event/tree.webp);
}

.btn-close {
    background-image: linear-gradient(to bottom, #ca3045, #990000);
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
</style>
