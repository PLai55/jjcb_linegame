<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import RankingTable from './RankingTable.vue';
import RewardTable from './RewardTable.vue';

const rewardTheads = ['得獎排名', '暱稱', '遊戲最大贏分', '獎勵內容'];
const rankingTheads = ['目前排名', '遊戲最大贏分'];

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
                        《幸運榜》是金金財寶娛樂城為 VIP
                        玩家設計的爆擊王挑戰賽。
                        <br />
                        只要在活動期間內,在電子遊戲(老虎機)或捕魚遊戲中達成「單次爆擊中最高獎金金額」,即可入榜爭霸!
                        <br />
                        每兩週結算一次,一擊成名、榮登金榜,角逐金王資格!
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
                        <li>僅限 VIP2 以上會員參加。</li>
                        <li>
                            僅計入「電子遊戲」與「捕魚遊戲」中單筆爆擊金額(不含桌遊等其他類型)。
                        </li>
                        <li>
                            排名依據為單筆中獎金額,金額相同時依爆擊時間排序。
                        </li>
                        <li>
                            排行榜每日更新,每兩週一 00:00 結算並重置新週數據。
                        </li>
                        <li>
                            禁止使用程式輔助、異常帳號、洗分等不當操作,平台有權取消資格。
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
