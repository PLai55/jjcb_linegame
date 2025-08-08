<script setup>
import { useMailUtils } from '@/composables/useMailUtils';

const { hasAttacheds } = useMailUtils();

const props = defineProps({
    content: Object
});
</script>
<template>
    <div
        class="bg-gradient-to-b from-[#E1CEC2] to-[#D5BDAF] text-[#333333] rounded-xl relative cursor-pointer"
    >
        <span
            v-if="!content.isRead"
            class="absolute z-10 left-0 top-[-20%] text-sm text-white rounded-[8px] bg-[#F24848] py-1 px-1"
        >
            NEW
        </span>
        <div class="flex items-center p-4">
            <div
                class="flex flex-col items-start justify-between overflow-hidden w-full"
            >
                <p
                    class="text-[#333333] text-left w-full font-bold text-ellipsis whitespace-nowrap overflow-hidden"
                >
                    {{ content.title }}
                </p>
                <span class="text-[#7D523D] text-xs font-medium">
                    {{ content.createTime }}
                </span>
            </div>
            <div v-if="hasAttacheds(content)" class="ml-auto h-10 w-10">
                <img src="@/assets/images/play-now/gift-icon.webp" alt="" />
            </div>
        </div>
    </div>
</template>
