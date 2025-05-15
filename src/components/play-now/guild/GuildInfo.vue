<script setup>
const props = defineProps({
    guildInfo: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div class="my-4 flex gap-4 items-center">
        <img :src="guildInfo.image" alt="" class="w-24 h-24 rounded-full" />
        <div class="flex flex-col w-full gap-y-2">
            <span style="color: #fff8e2" class="text-xl text-left font-bold">
                {{ guildInfo.name }}
            </span>
            <div class="flex justify-between items-center gap-x-4">
                <span style="color: #ffc100" class="font-bold">
                    等級：{{ guildInfo.level }}
                </span>
                <slot name="inviteLink"></slot>
            </div>
            <slot name="inviteCode"></slot>
        </div>
    </div>
</template>
