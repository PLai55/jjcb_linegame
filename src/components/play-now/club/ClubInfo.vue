<script setup>
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import clubDefaultIcon from '@/assets/images/play-now/club-default-image.webp';
const props = defineProps({
    clubInfo: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div class="w-full mt-4 flex gap-4 items-center mb-0">
        <div class="relative px-2">
            <img
                v-if="!clubInfo.image"
                :src="clubDefaultIcon"
                alt="公會圖片"
                class="w-[120px] h-[100px] rounded-full"
            />
            <img
                v-else
                :src="clubInfo.image"
                alt="公會圖片"
                class="w-[120px] h-[100px] rounded-full"
            />
            <img
                :src="userAvatarFrame"
                alt="公會圖片外框"
                class="w-[100px] h-[100px] rounded-full absolute top-0 left-0 z-1"
            />
        </div>
        <div class="flex flex-col w-full gap-y-2">
            <div class="flex flex-row justify-between items-center">
                <span
                    style="color: #333333"
                    class="text-[18px] text-left font-bold inline-bold"
                >
                    {{ clubInfo.name }}
                </span>
            </div>
            <div
                class="flex flex-col items-start 400:flex-row 400:items-center justify-between gap-x-1 flex-wrap gap-y-2"
            >
                <span style="color: #ca3045" class="flex font-[800] w-full">
                    等級：{{ clubInfo.level }}
                </span>
            </div>
            <slot name="inviteCode"></slot>
            <slot name="inviteLink"></slot>
        </div>
    </div>
</template>
