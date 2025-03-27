<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
</script>
<template>
    <div class="flex flex-col text-left">
        <span class="text-3xl font-bold pl-8">注意事項</span>
        <SectionContent>
            <template #content>
                <div class="flex flex-col pl-4 text-lg leading-loose">
                    <ul class="list-decimal pl-4">
                        <li>本活動僅限 VIP 2 以上會員參加，敬請留意。</li>
                        <li>
                            榜單將於每日 00:00 更新，並於每週一 00:00
                            進行全面更新與結算。如欲查詢即時排行，請至遊戲內排行榜確認。
                        </li>
                        <li>
                            若有多位玩家達成相同分數，則依照上榜時間的先後順序決定最終排名。
                        </li>
                        <li>
                            活動獎勵將於結算後依序發送至遊戲信箱，請注意查收。
                        </li>
                        <li>
                            娛樂城保留活動最終解釋權，若發現異常行為（如大量人頭帳號、異常
                            IP、同設備註冊等），平台有權取消獎勵並凍結相關帳號。
                        </li>
                        <li>
                            金金財寶娛樂城保留隨時調整或終止本活動的權利，相關變更將會顯示於公告，恕不另行通知。
                        </li>
                    </ul>
                </div>
            </template>
        </SectionContent>
    </div>
</template>
