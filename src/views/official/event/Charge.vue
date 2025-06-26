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
                rankRange: '所有玩家',
                reward: '已註冊之有效會員帳號,活動期間內累積儲值金額即自動參賽(無需報名)'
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
                                    《儲值榜》是金金財寶娛樂城推出的儲值積分競賽。玩家只要在活動期
                                    間內累積實際儲值金額,即可參加排行挑戰。每期榜單結束時,依照累
                                    積儲值金額高低進行排名,贏得寶幣獎勵與金王積分與限定VIP金
                                    卡,並有機會晉級總榜前十強!
                                </p>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        儲值王榜:個人儲值金額累計前 50
                                        名,贈送鉅額寶幣及純金VIP卡
                                    </li>
                                    <li>
                                        第一名:50萬寶幣 + 100
                                        積分+金金財寶純金VIP卡
                                    </li>
                                    <li>
                                        第二名:40萬寶幣 + 80
                                        積分+金金財寶純金VIP卡
                                    </li>
                                    <li>
                                        第三名:30萬寶幣 + 60
                                        積分+金金財寶純金VIP卡
                                    </li>
                                    <li>第4名到第10名:10萬寶幣 + 50 積分</li>
                                    <li>第11名到第20名:8萬寶幣 + 40 積分</li>
                                    <li>第21名到第30名:5萬寶幣 + 30 積分</li>
                                    <li>第31名到第40名:3萬寶幣 + 20 積分</li>
                                    <li>第41名到第50名:1萬寶幣 + 10 積分</li>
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
                                        <p class="text-xl">📝 儲值流程</p>
                                        <ul
                                            class="list-decimal text-lg pl-8 leading-loose"
                                        >
                                            <li>
                                                玩家登入【金金財寶娛樂城遊戲頁面】或官網【
                                                <span
                                                    class="text-indigo-500 underline"
                                                >
                                                    <RouterLink
                                                        to="/topup-points"
                                                    >
                                                        儲值點數
                                                    </RouterLink>
                                                </span>
                                                】
                                            </li>
                                            <li>
                                                前往「儲值中心」選擇支付方式,完成儲值程序
                                            </li>
                                            <li>
                                                系統自動統計玩家活動期間內累積實際儲值金額(不含回饋點數、寶
                                                幣兌換)
                                            </li>
                                        </ul>
                                    </div>

                                    <div class="flex flex-col gap-y-2">
                                        <p class="text-xl">🎯 積分認定</p>
                                        <ul
                                            class="list-disc text-lg pl-8 leading-loose"
                                        >
                                            <li>
                                                每期榜單依活動期間「累積實際儲值金額」排序
                                            </li>
                                            <li>
                                                系統每日早上 12:00
                                                自動更新排行榜資訊
                                            </li>
                                            <li>
                                                排名前50名之玩家可獲得寶幣獎勵與對應「金王積分」
                                            </li>
                                            <li>
                                                每期結算後,積分將納入金王總榜累計
                                            </li>
                                        </ul>
                                    </div>

                                    <div class="flex flex-col gap-y-2">
                                        <p class="text-xl">
                                            📌 有效儲值條件需符合以下規定:
                                        </p>
                                        <ul
                                            class="list-decimal text-lg pl-8 leading-loose"
                                        >
                                            <li>
                                                僅統計玩家使用【官方儲值通道】實際付款金額
                                            </li>
                                            <li>
                                                活動回饋、贈點、寶幣轉換金額不納入計算
                                            </li>
                                            <li>
                                                若儲值失敗、重複儲值、非正常支付狀況,將不計入排行榜
                                            </li>
                                        </ul>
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
                                        每期結束後隔日統計數據、核對有效帳號與儲值狀態,並於3日內公布榜單
                                    </li>
                                    <li>
                                        新一期榜單開始後積分將歸零重新計算,舊期成績不遞延
                                    </li>
                                    <li>
                                        每期榜單將於該賽段結束後2天,中午12:00 -
                                        13:00公告於官網及社群媒體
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
                                        儲值金額以實際成功付款紀錄為準,使用第三方異常支付工具、取消付款者皆不列入統計
                                    </li>
                                    <li>
                                        若系統偵測帳號有異常儲值行為(如利用優惠或轉點跳板),將保留取消該帳號參賽資格的權利
                                    </li>
                                    <li>
                                        活動主辦方保留以下行為處置權:
                                        <ul>
                                            <li>
                                                。要求玩家提供儲值證明或身份驗證資料
                                            </li>
                                            <li>。排除或凍結異常帳號資格</li>
                                            <li>
                                                。定期進行帳戶審查與異常排查
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        活動純屬會員互動與平台推廣,與現金賭博無關,請勿進行誤導性宣傳
                                    </li>
                                    <li>
                                        金金財寶娛樂城保留對本活動之最終解釋、調整與中止權利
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
