<script setup>
import { useTemplateRef, watch } from 'vue';
import { CircleX } from 'lucide-vue-next';
const dialogRef = useTemplateRef('dialogRef');
const visible = defineModel();

const closeDialog = () => {
    visible.value = false;
};

const handleBackdropClick = (event) => {
    if (dialogRef.value && event.target === dialogRef.value) {
        closeDialog();
    }
};

watch(
    () => visible.value,
    () => {
        if (visible.value) {
            dialogRef.value.showModal();
            document.body.style.overflow = 'hidden';
        } else {
            dialogRef.value.close();
            document.body.style.overflow = 'auto';
        }
    }
);
</script>
<template>
    <dialog
        ref="dialogRef"
        class="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full lg:w-1/3 p-4 rounded-xl drop-shadow-xl"
        @click="handleBackdropClick"
    >
        <button
            class="absolute right-4 flex justify-end"
            @click.stop="closeDialog"
        >
            <CircleX class="w-6 h-6" />
        </button>
        <slot name="title"></slot>
        <slot name="content"></slot>
        <slot name="footer"></slot>
    </dialog>
</template>
