<script setup>
import SectionContent from '@/components/event/SectionContent.vue';
import EventNote from './EventNote.vue';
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
                <template #content>
                    <p class="pl-8 text-lg">
                        本排行根據本週單筆最大贏分進行排名，活動結算時，前三名玩家將獲得對應名次的寶幣獎勵！
                        <br />
                        高手雲集，競爭激烈！趕緊把握機會，爭取進入排行榜，獲取豐厚獎勵！
                    </p>

                    <p class="flex justify-center text-3xl text-gray-500 my-10">
                        統計中...
                    </p>
                </template>
            </SectionContent>
        </div>
        <EventNote />
    </div>
</template>
