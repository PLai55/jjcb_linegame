<script setup>
import EventNote from '@/components/event/EventNote.vue';
import SectionContent from '@/components/event/SectionContent.vue';
</script>
<template>
    <div
        class="bg-gradient-purpleBlush border-2 border-lavenderBlush rounded-xl p-4 flex flex-col gap-y-2"
    >
        <div class="flex flex-col gap-y-2 text-left pb-4">
            <div>
                <span class="text-3xl font-bold pl-8">活動方式</span>
            </div>
            <SectionContent>
                <template #content>大贏家排行榜</template>
            </SectionContent>
        </div>
        <EventNote />
    </div>
</template>
