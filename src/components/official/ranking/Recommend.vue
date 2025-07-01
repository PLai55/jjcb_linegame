<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import RankingTable from './RankingTable.vue';
import RewardTable from './RewardTable.vue';

const rewardTheads = ['得獎排名', '暱稱', '累計推薦積分', '獎勵內容'];
const rankingTheads = ['目前排名', '累計推薦積分'];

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
                        《推薦王榜》是金金財寶娛樂城推出的會員邀請挑戰賽。
                        <br />
                        玩家只要分享個人專屬推薦碼,邀請朋友完成註冊/綁定並儲值,每儲值滿$100得1積分,每儲值滿$200得2積分,以此類推
                        沒有上限。
                        <br />
                        每兩週結算一次,依據累積推薦積分高低決定排名,還有機會晉級金王總榜前十強!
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
                            被推薦者須在活動期間內首次綁定推薦碼,並完成最低儲值金額
                            100 元。
                        </li>
                        <li>
                            以未綁定過推薦碼用戶綁定推薦碼並在階段內完成儲值滿
                            100
                            元為有效,到下一個階段還想儲值得積分必須用不同的帳號再輸入推薦碼幫推薦碼用戶累積積分
                        </li>
                        <li>若積分相同,將以達成時間排序,先完成者優先排名。</li>
                        <li>
                            排行榜每日 00:00 更新,每兩週一 00:00
                            結算與重置新一輪數據。
                        </li>
                        <li>
                            禁止使用假帳號、重複設備、異常
                            IP等違規行為,經查證將取消參賽 與得獎資格。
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
