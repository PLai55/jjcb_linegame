<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { Search } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const searchInput = ref('');

onMounted(() => {
    emit('componentLoaded');
});
</script>
<template>
    <div
        class="max-w-430 flex gap-x-2 items-center justify-center mx-auto flex-wrap"
    >
        <div class="relative w-[60%]">
            <input
                type="text"
                v-model="searchInput"
                placeholder="請輸入公會名稱 "
                class="h-8 p-2 pl-3 w-full rounded-full border border-[#8C533A] placeholder:text-sm focus:outline-[#F16327]"
            />
            <search
                class="text-[#8C533A] absolute right-2 top-[50%] -translate-y-[50%] w-[20px] h-[20px] cursor-pointer"
            ></search>
            <X
                class="absolute text-white bg-[#999999] rounded-full right-8 top-[50%] -translate-y-[50%] cursor-pointer w-[20px] h-[20px]"
                @click="searchInput = ''"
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
