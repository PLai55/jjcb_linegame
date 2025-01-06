<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const emit = defineEmits(['close']);
const confirm = () => {
    emit('close');
};

const props = defineProps({
    errorMsg: {
        type: String,
        required: true
    }
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px] flex flex-col gap-1 px-24"
    >
        <div class="text-[16px]">{{ errorMsg }}</div>
        <GenericBtn
            class="mt-10"
            color="green"
            size="mini"
            text="確定"
            :btn-fn="confirm"
        />
    </div>
</template>
