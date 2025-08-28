<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { ChevronLeft } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
onMounted(() => {
    emit('componentLoaded');
});
</script>
<template>
    <div
        class="max-w-430 flex gap-x-1 items-center justify-between flex-wrap mt-1 min-[400px]:justify-center min-[400px]:gap-x-2"
    >
        <div class="relative w-[45%]">
            <ChevronLeft
                :size="30"
                class="absolute -left-[1.7rem] top-[50%] translate-y-[-50%] text-[#8C533A]"
            ></ChevronLeft>
            <input
                type="text"
                placeholder="請輸入會員暱稱"
                class="h-8 p-2 pl-3 w-full rounded-full border border-[#8C533A] placeholder:text-sm focus:outline-[#F16327]"
            />
            <X
                class="absolute text-white bg-[#999999] rounded-full right-2 top-[50%] -translate-y-[50%] cursor-pointer w-[20px] h-[20px]"
            />
        </div>
        <ClubButton
            type="confirm"
            text="建立公會"
            class="w-fit text-nowrap"
            @click=""
        />
    </div>
</template>
