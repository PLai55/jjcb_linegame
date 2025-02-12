<script setup>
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

const emit = defineEmits(['confirm']);
const isOpen = defineModel();

const confirm = () => {
    isOpen.value = false;
    emit('confirm');
};
</script>

<template>
    <BasePopup v-model="isOpen" :withCloseUI="false" :title="title">
        <template #content>
            <div
                class="flex flex-col items-center gap-y-6 p-4 text-white text-center"
            >
                {{ content }}
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center gap-x-4 py-4">
                <GenericBtn
                    size="small"
                    color="green"
                    :text="confirmText"
                    :btn-fn="confirm"
                />

                <GenericBtn
                    v-if="showCancel"
                    size="small"
                    color="green"
                    :text="cancelText"
                    :btn-fn="() => (isOpen = false)"
                />
            </div>
        </template>
    </BasePopup>
</template>
