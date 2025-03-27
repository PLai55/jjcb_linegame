<script setup>
import EventNote from '@/components/official/event/EventNote.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import RankingTable from './RankingTable.vue';
import RewardTable from './RewardTable.vue';

const rewardTheads = ['得獎排名', '暱稱', '寶幣餘額'];
const rankingTheads = ['目前排名', '寶幣餘額'];

const { isLoggin } = storeToRefs(useUserInfoStore());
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
                    <p class="pl-8 mb-4 text-lg">
                        本排行根據目前寶幣錢包餘額進行排名！
                    </p>
                    <RankingTable
                        v-if="isLoggin"
                        :table-heads="rankingTheads"
                    />
                    <RewardTable :table-heads="rewardTheads" />
                </template>
            </SectionContent>
        </div>
        <EventNote />
    </div>
</template>
