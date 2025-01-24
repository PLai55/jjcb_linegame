<script setup>
import { useTemplateRef, watch } from 'vue';
import { CircleX } from 'lucide-vue-next';
const dialogRef = useTemplateRef('dialogRef');
const visible = defineModel();

const closeDialog = () => {
    visible.value = false;
};

const handleBackdropClick = (event) => {
    console.log(dialogRef.value);
    if (dialogRef.value && event.target === dialogRef.value) {
        closeDialog();
    }
};

watch(
    () => visible.value,
    () => {
        if (visible.value) {
            // dialogRef.value.show();
            document.body.style.overflowY = 'hidden';
        } else {
            // dialogRef.value.close();
            document.body.style.overflowY = 'auto';
        }
    }
);
</script>
<template>
    <Teleport to="body">
        <div
            v-show="visible"
            ref="dialogRef"
            class="fixed inset-0 z-30 drop-shadow-xl backdrop-blur-sm bg-gray-200/20"
            @click="handleBackdropClick"
        ></div>
        <Transition
            enter-active-class="animate__animated animate__fadeIn"
            leave-active-class="animate__animated animate__fadeOut"
        >
            <div
                v-if="visible"
                class="w-3/4 xl:w-1/3 max-h-4/5 h-fit overflow-auto rounded-xl p-4 fixed z-30 inset-0 m-auto bg-white"
            >
                <div class="sticky top-0 right-0 flex justify-end">
                    <button @click.stop="closeDialog">
                        <CircleX class="w-6 h-6" />
                    </button>
                </div>
                <slot name="title"></slot>
                <slot name="content"></slot>
                <slot name="footer"></slot>
            </div>
        </Transition>
    </Teleport>
</template>
