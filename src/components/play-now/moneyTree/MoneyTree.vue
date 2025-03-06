<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { showReceivePopup } from '@/composables/useReceivePopup';
import { X } from 'lucide-vue-next';
import { computed } from 'vue';
const emit = defineEmits(['receive']);
const props = defineProps({
    reminderTime: String
});
const isOpen = defineModel();

const isCanReceive = computed(() => {
    return props.reminderTime === '可領取';
});
</script>
<template>
    <Teleport to="body">
        <div v-if="isOpen" class="fixed inset-0 backdrop-blur-sm z-20"></div>

        <Transition
            enter-active-class="animate__animated animate__zoomIn animate__faster"
            leave-active-class="animate__animated animate__zoomOut animate__faster"
        >
            <div
                v-if="isOpen"
                class="fixed inset-0 z-30 flex flex-col items-center w-full h-full"
            >
                <div class="h-full w-full p-2">
                    <div
                        class="h-full w-full bg-white border-4 border-red-500 grid items-end pb-10 rounded-2xl px-4"
                    >
                        <div
                            class="w-full bg-gray-400/40 backdrop-blur-sm rounded-2xl items-center py-4"
                        >
                            <div
                                v-if="isCanReceive"
                                class="flex flex-col gap-y-2 items-center"
                            >
                                <span class="text-white font-bold text-center">
                                    可領取獎勵
                                </span>
                                <GenericBtn
                                    :size="'small'"
                                    :color="'green'"
                                    :text="'領取'"
                                    @click="emit('receive')"
                                    :btn-fn="() => {}"
                                />
                            </div>
                            <div
                                v-else
                                class="flex flex-col gap-y-2 items-center"
                            >
                                <span class="text-white font-bold text-center">
                                    下次領獎倒數
                                </span>
                                <span
                                    class="text-3xl font-bold"
                                    style="
                                        color: #e75050;
                                        -webkit-text-stroke: 1px #ffa7a6;
                                    "
                                >
                                    {{ reminderTime }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    class="close-footer w-full h-[80px] flex justify-center items-center"
                >
                    <div
                        class="btn-close w-[48px] h-[48px] mt-0 mb-[16px] mx-[8px] bg-[#452201] flex justify-center items-center flex-row text-[#452201] rounded-full"
                    >
                        <button type="button" @click="isOpen = false">
                            <X
                                :stroke-width="4"
                                :size="24"
                                class="text-[#7f3f02]"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
<style scoped>
.close-footer {
    background-image: url(@/assets/images/play-now/close-footer.png);
    background-size: 100% 100%;

    .btn-close {
        background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
        box-shadow:
            0 8px 16px 0 rgba(69, 34, 1, 0.32),
            inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
            inset 0 2px 1px 0 #fafafa;
        text-shadow: 1px 1px 0 #fff8e4;
    }
}
</style>
