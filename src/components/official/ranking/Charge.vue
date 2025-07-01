<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import RankingTable from './RankingTable.vue';
import RewardTable from './RewardTable.vue';

const rewardTheads = ['得獎排名', '暱稱', '累計儲值金額', '獎勵內容'];
const rankingTheads = ['目前排名', '累計儲值金額'];

const { isLoggin } = storeToRefs(useUserInfoStore());
</script>
<template>
    <div
        class="bg-wine-gradient text-white rounded-xl p-4 flex flex-col gap-y-2"
    >
        <div class="flex flex-col gap-y-2 text-left pb-4">
            <div>
                <span class="text-3xl font-bold pl-8">活動方式</span>
            </div>
            <SectionContent>
                <template #content>
                    <p class="pl-8 mb-4 text-lg">
                        《儲值榜》是金金財寶娛樂城推出的儲值挑戰賽。
                        <br />
                        活動期間內,只要玩家累積實際儲值金額,就能參與排行榜競賽。
                        <br />
                        每兩週結算一次,依照總儲值金額進行排名,有機會贏得豐厚獎勵與晉級資格!
                    </p>
                    <RankingTable
                        v-if="isLoggin"
                        :table-heads="rankingTheads"
                    />
                    <RewardTable :table-heads="rewardTheads" />
                </template>
            </SectionContent>
        </div>
        <div class="flex flex-col text-left">
            <span class="text-3xl font-bold pl-8">注意事項</span>
            <SectionContent>
                <template #content>
                    <ul class="list-disc text-lg pl-8 leading-loose">
                        <li>
                            僅計入活動期間內實際入帳之儲值金額,不含贈點或其他活動加碼。
                        </li>
                        <li>
                            若儲值金額相同,則依完成時間排序,先達成者優先排名。
                        </li>
                        <li>
                            排行榜每日 00:00 更新,每兩週一 00:00 結算並重置。
                        </li>
                        <li>
                            嚴禁使用非法代儲、人頭帳號等手段參賽,平台保有審查與取消資格之權利。
                        </li>
                        <li>
                            活動獎勵將於結算後依序發送至遊戲信箱,請注意查收。
                        </li>
                        <li>
                            娛樂城保留活動最終解釋權,若發現異常行為(如大量人頭帳號、異常IP、同設備註冊等),平台有權取消獎勵並凍結相關帳號。
                        </li>
                    </ul>
                </template>
            </SectionContent>
        </div>
    </div>
</template>
