<script setup>
import {
    normalBtnSound,
    setSound,
    isSoundsOpen,
    closeSound
} from '@/utils/soundsManager';
import BasePopup from './BasePopup.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

defineProps({
    content: String,
    title: String,
    showCancel: Boolean,
    confirmText: String,
    cancelText: String,
    confirmColor: String,
    cancelColor: String
});

const emit = defineEmits(['confirm', 'cancel']);
const isOpen = defineModel();

const confirm = () => {
    setSound(normalBtnSound, isSoundsOpen);
    isOpen.value = false;
    setSound(normalBtnSound, isSoundsOpen);
    emit('confirm');
};
</script>

<template>
    <BasePopup v-model="isOpen" :withCloseUI="false" :title="title">
        <template #content>
            <div
                class="flex flex-col items-center gap-y-6 px-4 text-black text-center"
            >
                <span
                    v-html="content"
                    class="whitespace-pre-line text-[#7D523D]"
                ></span>
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center gap-x-4 py-4">
                <GenericBtn
                    v-if="showCancel"
                    size="small"
                    :color="'newRed'"
                    :is-border-exist="true"
                    :text="cancelText"
                    :btn-fn="
                        () => {
                            setSound(
                                closeSound,
                                isSoundsOpen
                            )((isOpen = false));
                        }
                    "
                />
                <GenericBtn
                    size="small"
                    :color="'newLightGreen'"
                    :text="confirmText"
                    :btn-fn="confirm"
                    :is-border-exist="true"
                />
            </div>
        </template>
    </BasePopup>
</template>
