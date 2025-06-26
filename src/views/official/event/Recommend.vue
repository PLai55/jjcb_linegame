<script setup>
import EventPharse from '@/components/official/event/EventPharse.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Table from '@/components/official/event/Table.vue';
import { reactive, ref } from 'vue';

const eventTable = [
    {
        tableHead: ['成功推薦人數', '獎勵內容'],
        rewards: [
            { rankRange: '1~5人', reward: '1,000寶幣/1人' },
            { rankRange: '6~10人', reward: '1,500寶幣/1人' },
            { rankRange: '11~15人', reward: '2,500寶幣/1人' },
            { rankRange: '16~20人', reward: '5,000寶幣/1人' }
        ]
    },
    {
        tableHead: ['成功推薦總人數', '獲得寶幣總數'],
        rewards: [
            { rankRange: '5人', reward: '5,000寶幣' },
            { rankRange: '10人', reward: '12,500寶幣' },
            { rankRange: '15人', reward: '25,000寶幣' },
            { rankRange: '20人', reward: '50,000寶幣' }
        ]
    },
    {
        tableHead: ['被推薦人儲值單筆/累計', '推薦人獎勵內容'],
        rewards: [
            {
                rankRange: '好友首次單筆儲值NT$100元(含)以上',
                reward: '200寶幣/1人'
            },
            {
                rankRange: '好友累計儲值滿NT$1,000元(含)以上',
                reward: '再拿3,000寶幣/1人'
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
                        <span class="text-3xl font-bold pl-8">
                            活動時程與榜單統計
                        </span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <ul class="list-disc text-lg pl-8 leading-loose">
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
                                    13:00公告於官網及社 群媒體
                                </li>
                            </ul>
                            <p class="text-lg">
                                ✅舉例:7/1–7/14賽段,於7/16中午12:00 -
                                13:00公告。
                            </p>
                        </template>
                    </SectionContent>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-decimal text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        推薦碼一經綁定即無法更改或取消,請務必確認輸入無誤。
                                        <ul>
                                            <li>
                                                。若輸入錯誤之無效碼,或綁定未完成即跳離頁面,皆視為無效推
                                                薦。
                                            </li>
                                            <li>
                                                。系統驗證後無法重新輸入,請玩家務必審慎操作。
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        系統將每日自動比對裝置、IP、帳號資訊,如發現異常或人為操控
                                        (如自推、同設備多帳號註冊),將直接排除該推薦紀錄,並視情況
                                        凍結參賽資格。
                                    </li>
                                    <li>
                                        活動主辦方將依據實際參與狀況,保留:
                                        <ul>
                                            <li>。要求玩家補交身份驗證資料</li>
                                            <li>。暫停或取消帳號參與資格</li>
                                            <li>
                                                。不定期進行資料清查與帳號審核的權利
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        本活動純屬品牌推廣與會員回饋,與賭博行為無關,請勿以營利性質
                                        進行宣傳或誤導參與。
                                    </li>
                                    <li>
                                        金金財寶娛樂城保留對本活動最終解釋、修改、暫停與終止權利,參
                                        與即視同同意所有規範條件。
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
                                <div class="flex flex-col gap-y-6">
                                    <div>
                                        <p class="text-xl">
                                            現在推薦好友註冊並成功綁定推薦碼,不只能參加排行榜,還能領「加
                                            碼寶幣獎勵」
                                            <br />
                                            趕快登入帳號中心複製你的推薦碼,把握每一個能幫你賺寶幣的好友!
                                        </p>
                                        <ul class="text-lg pl-8 leading-loose">
                                            <li>
                                                ✅ 舉例:推薦 20
                                                人,且每人單筆儲值超過(含) 100
                                                元,你就可以額外 賺到
                                                5萬4000寶幣!
                                            </li>
                                            <li>
                                                🎁 推薦就送,最高可賺 8,200
                                                寶幣/人!
                                            </li>
                                        </ul>
                                        <p class="text-lg">
                                            🔸 推薦越多,寶幣越爆! 只要成功推薦
                                            20 位好友註冊綁定,就能一路從 1,000
                                            拿到 5,000,總共 狂領 50,000 寶幣!
                                        </p>
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[0]"
                                        />
                                        <p>
                                            ＊推薦加碼寶幣獎勵上限為20位好友,第21位以上雖仍可綁定推薦碼與參加排行榜,但無額
                                            外推薦寶幣回饋。
                                        </p>
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <p class="text-xl">
                                            🔸【推薦數 × 寶幣總額】對照表
                                        </p>
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[1]"
                                        />
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <p class="text-xl">
                                            🔸還能多賺!只要你推薦的好友有儲值——你再賺一次!
                                            <br />
                                            備註:單筆滿 100 元才能拿 200 寶幣。
                                            儲值滿 1,000 元為「累計金額」
                                        </p>
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[2]"
                                        />
                                        <p>
                                            ＊200寶幣 與 3,000
                                            寶幣獎勵可疊加,但需符合單筆/累計條件
                                            <br />
                                            ＊推薦儲值加碼寶幣獎勵上限為20位好友,第21位以上雖仍可綁定推薦碼與參加排行榜,但
                                            無額外推薦寶幣回饋
                                        </p>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
