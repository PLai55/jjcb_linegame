<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const emit = defineEmits(['close']);

const close = () => {
    emit('close');
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="text-[18px] text-[#f7e207]">
            兌換失敗，帳號已兌換過此組序號或此序號已被使用過，請重新確認。
        </div>
        <GenericBtn text="確定" :btn-fn="close" color="green" size="small" />
    </div>
</template>
