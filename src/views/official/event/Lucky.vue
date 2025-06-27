<script setup>
import EventPharse from '@/components/official/event/EventPharse.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Table from '@/components/official/event/Table.vue';
import { reactive, ref } from 'vue';

const eventTable = [
    {
        tableHead: ['身分', '條件說明'],
        rewards: [
            {
                rankRange: '參賽玩家',
                reward: '僅限 VIP2 等級以上之金金財寶娛樂城會員,活動期間內即自動參加(無需報名)'
            }
        ]
    }
];

const eventPhase = reactive([
    {
        step: 1,
        isLock: true,
        isExpired: false,
        name: '第一階段',
        startTime: '2025-07-01 00:00:00',
        endTime: '2025-07-14 23:59:59'
    },
    {
        step: 2,
        isLock: true,
        isExpired: false,
        startTime: '2025-07-15 00:00:00',
        endTime: '2025-07-31 23:59:59',
        name: '第二階段'
    },
    {
        step: 3,
        isLock: true,
        isExpired: false,
        name: '第三階段',
        startTime: '2025-08-01 00:00:00',
        endTime: '2025-08-14 23:59:59'
    },
    {
        step: 4,
        isLock: true,
        isExpired: false,
        name: '第四階段',
        startTime: '2025-08-15 00:00:00',
        endTime: '2025-08-31 23:59:59'
    },
    {
        step: 5,
        isLock: true,
        isExpired: false,
        name: '第五階段',
        startTime: '2025-09-01 00:00:00',
        endTime: '2025-09-14 23:59:59'
    },
    {
        step: 6,
        isLock: true,
        isExpired: false,
        name: '第六階段',
        startTime: '2025-09-14 00:00:00',
        endTime: '2025-09-30 23:59:59'
    }
]);

const activePhase = ref(null);
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventPharse :pharseList="eventPhase" v-model="activePhase" />
            <div
                class="bg-wine-gradient text-white rounded-xl p-4 flex flex-col gap-y-2"
            >
                <div class="flex flex-col gap-y-2 text-left pb-4">
                    <div>
                        <span class="text-3xl font-bold pl-8">活動簡介</span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <div class="flex flex-col gap-y-6">
                                <p class="text-xl">
                                    《幸運榜》是金金財寶娛樂城為VIP玩家設計的爆擊挑戰賽。只要在活動
                                    期間內達成單次遊戲中最高爆獎金額,即可進入排行榜,贏得寶幣獎勵
                                    與金王積分,並有機會晉級總榜前十強!
                                </p>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        幸運榜:單次遊戲爆獎最高的玩家(遊戲類型:電子遊戲(老虎機)、
                                        補魚遊戲(其餘遊戲類型不包含在榜單計算範圍內)),榜上50名贈送
                                        鉅額寶幣。(限 VIP2 以上玩家參加)
                                    </li>
                                    <li>第一名:50萬寶幣 + 100 積分</li>
                                    <li>第二名:40萬寶幣 + 80 積分</li>
                                    <li>第三名:30萬寶幣 + 60 積分</li>
                                    <li>第4名到第10名:10萬寶幣 + 50 積分</li>
                                    <li>第11名到第20名:5萬寶幣 + 40 積分</li>
                                    <li>第21名到第30名:3萬寶幣 + 30 積分</li>
                                    <li>第31名到第40名:1萬寶幣 + 20 積分</li>
                                    <li>第41名到第50名:5000寶幣 + 10 積分</li>
                                </ul>
                            </div>
                        </template>
                    </SectionContent>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">參加資格</span>
                        <SectionContent>
                            <template #content>
                                <Table
                                    class="w-full xs:w-2/3"
                                    :table-data="eventTable[0]"
                                ></Table>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">活動內容</span>
                        <SectionContent>
                            <template #content>
                                <div class="flex flex-col gap-y-6">
                                    <div class="flex flex-col gap-y-2">
                                        <p class="text-xl">📝 參賽流程</p>
                                        <ul
                                            class="list-decimal text-lg pl-8 leading-loose"
                                        >
                                            <li>
                                                玩家登入遊戲平台,並選擇電子遊戲(老虎機)、補魚遊戲進行投注
                                                (其餘遊戲類型不包含在榜單計算範圍內)
                                            </li>
                                            <li>
                                                系統自動記錄每位玩家於活動期間的「單次爆擊中獎金額」
                                            </li>
                                            <li>
                                                每日早上 11:00
                                                系統更新排行榜,顯示爆擊前50名玩家與中獎金額
                                            </li>
                                        </ul>
                                        <p class="text-lg">
                                            📌
                                            單次爆擊定義:同一局遊戲內之單筆中獎金額(非多局累加)
                                        </p>
                                    </div>

                                    <div class="flex flex-col gap-y-2">
                                        <p class="text-xl">🎯 積分認定</p>
                                        <ul
                                            class="list-disc text-lg pl-8 leading-loose"
                                        >
                                            <li>
                                                每期排行榜依據玩家在活動期間內達成的「最高單筆爆擊金額」排序
                                            </li>
                                            <li>
                                                排名前50名可獲得寶幣獎勵與對應金王積分
                                            </li>
                                            <li>
                                                每位玩家每期僅採計一筆最高紀錄,不得累計多筆
                                            </li>
                                        </ul>
                                        <p class="text-lg">
                                            📌
                                            單次爆擊定義:同一局遊戲內之單筆中獎金額(非多局累加)
                                        </p>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">
                            活動時程與榜單統計
                        </span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-disc text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        每期活動時間:依主活動公告為準(如
                                        7/1–7/14、7/15–7/31 等)
                                    </li>
                                    <li>
                                        每期結束後隔日當期最高爆擊紀錄、數據、核對有效帳號與儲值狀
                                        態,並於3日內公布榜單
                                    </li>
                                    <li>
                                        新一期榜單開始後積分將歸零重新計算,舊期成績不遞延
                                    </li>
                                    <li>
                                        每期榜單將於該賽段結束後2天,中午12:00 -
                                        13:00公告於官網及社 群媒體
                                    </li>
                                </ul>

                                <p class="text-lg">
                                    ✅舉例:7/1–7/14賽段,於7/16中午12:00 -
                                    13:00公告。
                                </p>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-decimal text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        僅統計單局爆擊結果,不計多局合併或長時間累積中獎金額
                                    </li>
                                    <li>
                                        同帳號多次爆擊將擇其最高金額進入排行
                                    </li>
                                    <li>
                                        系統若偵測以下異常操作,將取消資格:
                                        <ul class="list-disc">
                                            <li>
                                                掛機、自動程式操作、異常輪播
                                            </li>
                                            <li>
                                                跨帳號控制或利用漏洞操縱結果
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        爆擊紀錄如遇系統或遊戲異常,以金金財寶娛樂城伺服器後台紀錄為
                                        唯一依據
                                    </li>
                                    <li>
                                        活動主辦方保留以下權利:
                                        <ul class="list-disc">
                                            <li>審查玩家紀錄與身份驗證</li>
                                            <li>排除異常操作與取消獲獎資格</li>
                                            <li>
                                                修改、暫停或終止活動之全部內容
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        本活動純屬平台娛樂推廣,與現金賭博行為無關
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">
                            同步加碼活動
                        </span>
                        <SectionContent>
                            <template #content>
                                <div class="flex flex-col gap-y-4">
                                    <p class="text-lg">
                                        💰 不是榜首,也能賺寶幣!儲值達標就送!
                                        <br />
                                        🔥 滿千抽獎｜破萬回饋｜儲值 66,000
                                        再解鎖神秘特典
                                    </p>
                                    <ul
                                        class="list-disc text-lg pl-8 leading-loose"
                                    >
                                        <li>
                                            💰【儲值滿66,000元】:獲得秘密約會周邊贈禮(每人限領一次)
                                        </li>
                                        <li>
                                            🎁【儲值滿千抽獎】:每滿1000元可得一次抽獎機會(上限100
                                            次),抽 iPhone 17 Pro Max &
                                            金金財寶娛樂城周邊
                                        </li>
                                    </ul>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
