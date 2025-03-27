<script setup>
import { useMailUtils } from '@/composables/useMailUtils';

const { hasAttacheds } = useMailUtils();

const props = defineProps({
    content: Object
});
</script>
<template>
    <div class="bg-gray-300 rounded-xl relative cursor-pointer">
        <span
            v-if="!content.isRead"
            class="absolute z-10 left-0 translate-x-4 -translate-y-1.5 text-sm text-red-500 italic text-shadow-white"
        >
            NEW
        </span>
        <div class="flex items-center p-4">
            <div
                class="flex flex-col items-start justify-between overflow-hidden w-full"
            >
                <p
                    class="text-coffee text-left w-full font-bold text-ellipsis whitespace-nowrap overflow-hidden"
                >
                    {{ content.title }}
                </p>
                <span class="text-gray-500 text-xs">
                    {{ content.createTime }}
                </span>
            </div>
            <div v-if="hasAttacheds(content)" class="ml-auto h-10 w-10">
                <img src="@/assets/images/play-now/gift-icon.webp" alt="" />
            </div>
        </div>
    </div>
</template>
