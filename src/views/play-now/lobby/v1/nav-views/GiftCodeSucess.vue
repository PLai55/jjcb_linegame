<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const emit = defineEmits(['close']);

const close = () => {
    emit('close');
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="text-[18px] text-[#f7e207]">恭喜您！兌換成功！</div>
        <GenericBtn text="確定" :btn-fn="close" color="green" size="small" />
    </div>
</template>
