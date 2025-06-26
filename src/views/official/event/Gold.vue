<script setup>
import eventRecords from '@/assets/data/eventRecords.json';
import EventPharse from '@/components/official/event/EventPharse.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Table from '@/components/official/event/Table.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { computed, reactive, ref } from 'vue';

const eventTable = {
    gold: {
        tableHead: ['排名範圍', '金王積分'],
        rewards: [
            { rankRange: '第1名', reward: '100 分' },
            { rankRange: '第2名', reward: '80 分' },
            { rankRange: '第3名', reward: '60 分' },
            { rankRange: '第4-10名', reward: '50 分' },
            { rankRange: '第11-20名', reward: '40 分' },
            { rankRange: '第21-30名', reward: '30 分' },
            { rankRange: '第31-40名', reward: '20 分' },
            { rankRange: '第41-50名', reward: '10 分' }
        ]
    }
};

const uStore = useUserInfoStore();
const activePhase = ref(null);

const record = computed(() => {
    const result = eventRecords.find(
        (record) =>
            record.seq_id === uStore.officialProfile.seqUserId &&
            record.event_phase === activePhase.value
    );

    if (!result) {
        return {
            score: 0,
            win_count: 0,
            my_recharge: 0,
            invite_count: 0,
            invite_recharge: 0,
            total_bet: 0,
            event_phase: activePhase.value
        };
    }
    return result;
});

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

const activePhaseContent = computed(() => {
    // 如果沒有階段，找第一個解鎖的階段
    if (!activePhase.value) {
        return eventPhase.find((phase) => !phase.isLock);
    }
    // 不然返回使用者點擊的階段
    return eventPhase.find((phase) => phase.step === activePhase.value);
});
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
                        <span class="text-3xl font-bold pl-8">活動方式</span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <p class="text-lg pl-8 leading-loose mb-2">
                                《名留金金|金王爭霸賽》為金金財寶娛樂城於 2025
                                年第三季推出之大型會員挑戰賽,活動期間共分為六個雙週賽段,玩家可透過下列三種玩法進行比賽:
                            </p>
                            <ul class="list-disc text-lg pl-8">
                                <li>推薦好友綁碼儲值</li>
                                <li>累積儲值金額</li>
                                <li>單次爆擊金額</li>
                            </ul>
                            <p class="text-lg pl-8 leading-loose mb-2">
                                每期榜單結束後將發放對應獎勵與「金王積分」,活動結束時將
                                依照「總積分」進行最終排名,前十名將受邀參加限定「頒獎典
                                禮 × 秘密約會」。
                            </p>
                        </template>
                    </SectionContent>
                </div>
                <div class="flex flex-col gap-y-2 text-left pb-4">
                    <div>
                        <span class="text-3xl font-bold pl-8">活動時間</span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <ul class="list-disc pl-8 text-lg leading-loose">
                                <li>
                                    活動總期間:2025/7/1 (一) – 2025/9/30 (二)
                                </li>
                                <li>
                                    共計六個雙週賽段:7/1–7/14、7/15–7/31、8/1–8/14、
                                    8/15–8/31、9/1–9/14、9/15–9/30
                                </li>
                                <li>每日排行榜資訊於 12:00 自動更新</li>
                                <li>
                                    每期榜單於該賽段最後一天 23:59:59 結算,隔日
                                    00:00:00 重 啟下一期
                                </li>
                                <li>
                                    每期榜單將於該賽段結束後2天,中午12:00 -
                                    13:00公告於官 網及
                                    <a
                                        href="https://www.facebook.com/goldent9453/"
                                        target="_blank"
                                        class="text-indigo-500 underline"
                                    >
                                        FB粉絲專頁
                                    </a>
                                </li>
                                <li>
                                    舉例:7/1–7/14賽段,於7/16中午12:00 -
                                    13:00公告。
                                </li>
                            </ul>
                        </template>
                    </SectionContent>
                </div>
                <div class="flex flex-col text-left">
                    <span class="text-3xl font-bold text-white pl-4">
                        活動榜單玩法概覽
                    </span>
                    <SectionContent>
                        <template #content>
                            <ul class="list-disc pl-8 text-lg leading-loose">
                                <li>
                                    <span class="text-xl">1. 推薦王榜</span>
                                    <br />
                                    <p>
                                        玩法說明:
                                        分享專屬推薦碼,邀請新朋友註冊+儲值滿100元,
                                        即可獲得1票推薦積分。 積分計算:
                                        每期依推薦成功數排名前50名者,獲得寶幣獎勵與金
                                        王積分。
                                    </p>
                                </li>
                                <li>
                                    <span class="text-xl">2. 儲值榜</span>
                                    <br />
                                    <p>
                                        玩法說明:
                                        統計玩家於該期內「實際儲值金額總額」,前50名進
                                        榜。 積分計算:
                                        排名越前者獲得越高寶幣獎勵與金王積分。
                                    </p>
                                </li>
                                <li>
                                    <span class="text-xl">3. 幸運榜</span>
                                    <br />
                                    <p>
                                        玩法說明:
                                        統計該期內「單次爆擊金額」最高的前50名玩家(限
                                        VIP2以上)。 積分計算:
                                        每人僅採計一次最高爆擊紀錄,依排名給予寶幣與金
                                        王積分。
                                    </p>
                                </li>
                            </ul>
                        </template>
                    </SectionContent>
                </div>
                <div class="flex flex-col text-left">
                    <span class="text-3xl font-bold text-white pl-4">
                        各期榜單累計積分對照表
                    </span>
                    <SectionContent>
                        <template #content>
                            <Table
                                class="w-2/3"
                                :table-data="eventTable.gold"
                            />
                            <p class="text-center text-lg">
                                📌
                                每位玩家每期最多可於三榜皆上榜,分數可累加進總積分計算。
                            </p>
                        </template>
                    </SectionContent>
                </div>
                <div class="flex flex-col text-left">
                    <span class="text-3xl font-bold text-white pl-4">
                        名留金金 總積分規則+獎勵
                    </span>
                    <SectionContent>
                        <template #content>
                            <div class="flex flex-col gap-y-4">
                                <ul
                                    class="list-disc pl-8 text-lg leading-loose"
                                >
                                    <li>
                                        總積分由六期榜單加總而成,範圍涵蓋三榜所得積分總和
                                    </li>
                                    <li>
                                        總積分排名前10名即為「金王十強」,進入終極爭霸榮譽階段
                                    </li>
                                    <li>
                                        結算後將頒發「寶幣獎勵」、「專屬純金獎牌」與「封王之夜邀請函」
                                    </li>
                                </ul>

                                <div class="flex flex-col gap-y-4 text-lg">
                                    <p class="text-xl">積分合計排名:</p>
                                    <ul class="pl-8 leading-loose">
                                        <li>
                                            第一名:150萬寶幣+專屬純金獎牌*1
                                            (重量不同)
                                        </li>
                                        <li>
                                            第二名:100萬寶幣+專屬純金獎牌*1
                                            (重量不同)
                                        </li>
                                        <li>
                                            第三名:50萬寶幣+專屬純金獎牌*1
                                            (重量不同)
                                        </li>
                                        <li>第4名到第10名:30萬寶幣</li>
                                        <li>第11名到第30名:20萬寶幣</li>
                                        <li>第31名到第50名:10萬寶幣</li>
                                        <li>
                                            參與獎:1萬寶幣(曾經獲得積分即可獲得)
                                        </li>
                                    </ul>
                                    <p>
                                        加總積分前 10
                                        名,受邀參加「頒獎典禮×秘密約會」 (
                                        知名日系女優 / 藝人餐敘會 )
                                    </p>
                                </div>
                            </div>
                        </template>
                    </SectionContent>
                </div>
                <div class="flex flex-col text-left">
                    <span class="text-3xl font-bold text-white pl-4">
                        秘密約會介紹
                    </span>
                    <SectionContent>
                        <template #content>
                            <div class="flex flex-col gap-y-4">
                                <div class="flex flex-col gap-y-4 text-lg">
                                    <p class="text-xl">🎉 封王典禮內容:</p>
                                    <ul
                                        class="list-disc pl-8 text-lg leading-loose"
                                    >
                                        <li>
                                            頒發實體純金獎牌 ×
                                            專屬榮譽證書(獎牌重量依名次不同)
                                        </li>
                                        <li>
                                            官方攝影紀錄 × 名人共照 × 榮譽牆展示
                                        </li>
                                        <li>
                                            私密互動橋段 × 指定座位席次 ×
                                            限定周邊贈禮
                                        </li>
                                    </ul>

                                    <p class="text-xl">🌹 秘密約會安排:</p>
                                    <ul
                                        class="list-disc pl-8 text-lg leading-loose"
                                    >
                                        <li>
                                            專屬「知名日系女優/人氣藝人」席次安排
                                        </li>
                                        <li>
                                            與金王十強共進晚宴、遊戲互動與拍照留念
                                        </li>
                                        <li>
                                            活動採「實名制登記」方式,不得轉讓/不得兌換現金
                                        </li>
                                    </ul>
                                    <p class="text-lg">
                                        📌
                                        參加者將另行以簡訊/站內信通知完整流程與報名時程
                                    </p>
                                </div>
                            </div>
                        </template>
                    </SectionContent>
                </div>

                <div class="flex flex-col text-left">
                    <span class="text-3xl font-bold text-white pl-4">
                        注意事項
                    </span>
                    <SectionContent>
                        <template #content>
                            <div class="flex flex-col gap-y-4">
                                <ul
                                    class="list-decimal pl-8 text-lg leading-loose"
                                >
                                    <li>
                                        本活動僅限金金財寶娛樂城註冊會員參加,若有帳號異常、停權紀錄、
                                        重複帳號等情況,主辦單位有權取消參賽與得獎資格。
                                    </li>
                                    <li>
                                        各榜單排名與積分計算,依據系統後台紀錄為準,玩家不得異議或要求
                                        重新計算。
                                    </li>
                                    <li>
                                        所有獎項不得轉讓、兌換現金或轉售,若發現異常交易或違規操作,將
                                        取消資格並追回獎勵。
                                    </li>
                                    <li>
                                        「推薦王榜」積分以新用戶綁定推薦碼並完成首筆儲值滿
                                        100 元為有 效,且不可重複計算。
                                    </li>
                                    <li>
                                        「幸運榜」參與資格限 VIP2
                                        以上玩家,每期僅計入一筆最高爆擊紀錄。
                                    </li>
                                    <li>
                                        每日榜單更新時間為中午
                                        12:00,最終結算時間以活動期末日 23:59:59
                                        為準。
                                    </li>
                                    <li>
                                        總榜前十名玩家需完成實名登記,方能參與頒獎典禮及秘密約會,相關
                                        流程將以簡訊/站內信另行通知。
                                    </li>
                                    <li>
                                        若遇不可抗力因素(如系統異常、活動變更),主辦單位保留調整活動
                                        內容、獎項或時間之權利,並以官網公告為主。
                                    </li>
                                    <li>
                                        參與活動即表示同意主辦單位蒐集、使用中獎者個人資料進行後續聯繫
                                        與行銷通知,並可能用於活動紀錄、報導或宣傳用途。
                                    </li>
                                    <li>
                                        10.本活動之最終解釋權歸金金財寶娛樂城所有。如有疑問,
                                        <a
                                            href="https://lin.ee/kotW071"
                                            target="_blank"
                                            class="text-indigo-500 underline"
                                        >
                                            請洽客服人員。
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </template>
                    </SectionContent>
                </div>
            </div>
        </div>
    </section>
</template>
