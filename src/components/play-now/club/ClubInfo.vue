<script setup>
const props = defineProps({
    clubInfo: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div class="w-full my-4 flex gap-4 items-center">
        <img :src="clubInfo.image" alt="" class="w-24 h-24 rounded-full" />
        <div class="flex flex-col w-full gap-y-2">
            <span style="color: #fff8e2" class="text-xl text-left font-bold">
                {{ clubInfo.name }}
            </span>
            <div
                class="flex flex-col items-start 400:flex-row 400:items-center justify-between gap-x-1"
            >
                <span style="color: #ffc100" class="flex font-bold">
                    等級：{{ clubInfo.level }}
                </span>
                <slot name="inviteLink"></slot>
            </div>
            <slot name="inviteCode"></slot>
        </div>
    </div>
</template>
