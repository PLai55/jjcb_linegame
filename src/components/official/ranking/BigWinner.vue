<script setup>
import EventNote from '@/components/official/event/EventNote.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import RankingTable from './RankingTable.vue';
import RewardTable from './RewardTable.vue';

const rewardTheads = [
    '得獎排名',
    '暱稱',
    '遊戲名稱',
    '單筆最大贏分',
    '獎勵內容'
];
const rankingTheads = ['目前排名', '單筆最大贏分'];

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
                        本排行根據本週單筆最大贏分進行排名，活動結算時，前三名玩家將獲得贏分比例的寶幣獎勵！
                        <br />
                        高手雲集，競爭激烈！趕緊把握機會，爭取進入排行榜，獲取豐厚獎勵！
                    </p>
                    <RankingTable
                        v-if="isLoggin"
                        :table-heads="rankingTheads"
                    />
                    <RewardTable :table-heads="rewardTheads" />

                    <div class="xs:pl-8 text-lg">
                        <ul
                            class="w-fit flex flex-col gap-y-2 p-2 overflow-x-auto"
                        >
                            <li class="flex gap-x-2 items-center">
                                <span>第一名：最大贏分 x 10%</span>
                                <img
                                    src="@/assets/images/play-now/icon-coin-01.webp"
                                    alt=""
                                    class="w-8 h-8"
                                />
                            </li>
                            <li class="flex gap-x-2 items-center">
                                <span>第二名：最大贏分 x 8%</span>
                                <img
                                    src="@/assets/images/play-now/icon-coin-01.webp"
                                    alt=""
                                    class="w-8 h-8"
                                />
                            </li>
                            <li class="flex gap-x-2 items-center">
                                <span>第三名：最大贏分 x 6%</span>
                                <img
                                    src="@/assets/images/play-now/icon-coin-01.webp"
                                    alt=""
                                    class="w-8 h-8"
                                />
                            </li>
                        </ul>
                        <p>獎勵至小數點第二位，如有餘數無條件進位。</p>
                    </div>
                </template>
            </SectionContent>
        </div>
        <EventNote />
    </div>
</template>
