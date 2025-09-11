<script setup>
import EventPharse from '@/components/official/event/EventPharse.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Table from '@/components/official/event/Table.vue';
import { onMounted, reactive, ref } from 'vue';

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
        isLock: false,
        isExpired: false,
        name: '活動期間',
        startTime: '2025-08-14 00:00:00',
        endTime: '2025-10-06 23:59:59'
    }
]);

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};
onMounted(() => {
    scrollToTop();
});
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventPharse :pharseList="eventPhase" :is-single-pharse="true" />
            <div
                class="bg-wine-gradient text-white rounded-xl p-4 flex flex-col gap-y-2"
            >
                <div class="flex flex-col gap-y-2 text-left pb-4">
                    <div>
                        <span class="text-3xl font-bold pl-8">活動方式</span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <div class="flex flex-col gap-y-6">
                                <div class="text-xl">
                                    <p class="mb-1">
                                        10月限定・性感女優森澤佳奈親臨台灣，只為金金VIP
                                        玩家獻上神秘邀約
                                    </p>
                                    <p class="mb-1">
                                        這不是普通的簽名會，也不是線上的影片互動，這是一場由森澤佳奈本人親自出席的實體活動
                                    </p>
                                    <p class="mb-1">
                                        只邀請金金財寶娛樂城的頂尖玩家參加——真正的玩家，才能獲得參與這場「禁忌之夜」的資格
                                    </p>
                                </div>

                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        只要完成以下條件，即有機會取得活動門票：
                                    </li>
                                    <li>1. 活動期間內完成儲值</li>
                                    <li>2. 進入「森澤專屬排行榜」前 50 名</li>
                                    <li>
                                        3. 達成排名＋門檻雙重標準，成功獲得門票
                                    </li>
                                    <li>
                                        ※
                                        活動採雙門檻制度：僅進榜不足以獲票，需同時達到指定儲值金額門檻
                                    </li>
                                </ul>
                            </div>
                        </template>
                    </SectionContent>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">
                            門票名額分佈
                        </span>
                        <SectionContent>
                            <template #content>
                                <div class="flex flex-col gap-y-6">
                                    <ul class="text-lg pl-8 leading-loose">
                                        <li>🎖金王專屬卡（額外 10 名）</li>
                                        <li>
                                            *
                                            至尊禁忌卡｜僅限《名留金金》活動最終總積分前
                                            10 名玩家獲得
                                        </li>
                                        <li>* 不開放抽籤、不接受轉讓</li>
                                    </ul>
                                    <ul class="text-lg pl-8 leading-loose">
                                        <li>🏆 森澤專屬排行榜（限量 50 名）</li>
                                        <li>
                                            *
                                            限量魅惑卡｜儲值滿30,000元，排行榜第
                                            1－10 名
                                        </li>
                                        <li>
                                            *
                                            幻想告白卡｜儲值滿20,000元，排行榜第
                                            11－25 名
                                        </li>
                                        <li>
                                            *
                                            入場特選卡｜儲值滿10,000元，排行榜第
                                            26－50 名
                                        </li>
                                    </ul>
                                    <ul class="text-lg pl-8 leading-loose">
                                        <li>
                                            📌「至尊禁忌卡」為限定名額，僅限《名留金金》活動最終總積分前10名玩家獲得
                                        </li>
                                        <li>
                                            📌
                                            每位玩家限得一張門票，不得重複、轉讓或冒名出席
                                        </li>
                                        <li>📌 現場禁止錄音、錄影、直播</li>
                                        <li>
                                            📌
                                            所有門票等級皆需達到對應金額門檻方可生效
                                        </li>
                                        <li>
                                            📌各卡別儲值福利請至
                                            <a
                                                href="https://www.facebook.com/photo/?fbid=122247537152185873&set=a.122240657180185873"
                                                class="text-indigo-500 underline"
                                            >
                                                FB粉絲專頁
                                            </a>
                                            ！
                                        </li>
                                    </ul>
                                </div>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">活動時程</span>
                        <SectionContent>
                            <template #content>
                                <div class="flex flex-col gap-y-6">
                                    <div class="flex flex-col gap-y-2">
                                        <ul class="text-lg pl-8 leading-loose">
                                            <li>
                                                活動期間｜2025/08/14（週四）～
                                                2025/10/06（週一）
                                            </li>
                                            <li>
                                                榜單更新｜每日更新榜單一次、每週公告榜單一次
                                            </li>
                                            <li>
                                                約會時間｜預計於
                                                2025/10/19晚間，於台北舉行
                                            </li>
                                            <li>
                                                名單公告｜最終名單將於活動結束後公佈，並致電通知本人
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        *
                                        本活動為限量參與，門票不得轉讓、兌換或延後使用
                                    </li>
                                    <li>
                                        *
                                        若排名進榜但未達儲值門檻，將不具備參與資格
                                    </li>
                                    <li>
                                        *
                                        本活動為限量參與，門票不得轉讓、兌換、轉售或延後使用，僅限得獎本人參與
                                    </li>
                                    <li>
                                        *
                                        每位玩家限得一張門票資格，如同時符合多項資格，僅擇最高等級者保留
                                    </li>
                                    <li>
                                        *
                                        活動當天須出示有效身份證件與帳號驗證資料以完成報到
                                    </li>
                                    <li>
                                        *
                                        若經查證資格不符或冒名頂替，將立即取消資格，並不另行補發名額
                                    </li>
                                    <li>
                                        *
                                        活動現場全程禁止錄音、錄影、直播，違者將強制退場，且帳號永久停權
                                    </li>
                                    <li>
                                        *
                                        活動當天如未準時出席者，視同放棄，不提供延期或替代方案
                                    </li>
                                    <li>
                                        *
                                        如因不可抗力（疫情、天災等）需延期或變更活動時間地點，將另行公告
                                    </li>
                                    <li>
                                        *
                                        若經系統偵測發現有任何不當行為（如刷榜、異常儲值、虛假帳號操作），平台有權取消資格
                                    </li>
                                    <li>
                                        * 所有活動最終解釋權歸金金財寶娛樂城所有
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="event-QA-section flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">活動QA</span>
                        <SectionContent>
                            <template #content>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q1｜我儲值滿了門檻，但沒有進排行榜，可以參加活動嗎？
                                    </li>
                                    <li>
                                        ❌
                                        不行。本活動採「雙門檻制度」：必須同時進榜＋達標儲值金額，才有資格參與。未進榜
                                        者，即使達到金額門檻，也不具備參加資格。
                                    </li>
                                </ul>

                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q2｜我進榜了，但儲值金額還沒達門檻，可以參加嗎？
                                    </li>
                                    <li>
                                        ❌
                                        不行。進榜只是第一步，還需達成對應門票的最低儲值門檻，才能領取門票。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q3｜榜單什麼時候更新？我要怎麼看自己有沒有進榜？
                                    </li>
                                    <li>
                                        📊
                                        榜單每日內部更新一次，每週公告一次遮碼排行榜。請密切關注金金財寶娛樂城官方網
                                        站、粉絲團與 LINE 群訊息。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q4｜我可以幫朋友參加嗎？門票可以送人嗎？
                                    </li>
                                    <li>
                                        ❌
                                        不可以。本活動門票限得獎者本人參與，不得轉讓、代理或冒名出席。入場當天需出示有
                                        效身份證件與帳號驗證資料。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q5｜我中了兩個門票資格，可以都參加嗎？
                                    </li>
                                    <li>
                                        🚫
                                        不行。每位玩家限得一張門票，若同時符合多項資格，僅保留等級最高者。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q6｜我臨時無法出席，可以保留資格或退換嗎？
                                    </li>
                                    <li>
                                        ❌
                                        無法保留或轉讓。活動為一次性限定，若未能如期報到，將視同放棄，恕不另做補償或保
                                        留。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>Q7｜活動現場可以拍照／錄影嗎？</li>
                                    <li>
                                        📵
                                        全面禁止自行錄音、錄影、直播。現場如有違規情事，將立刻退場並永久停權帳號。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q8｜門票會以什麼形式通知？我怎麼知道我中獎了？
                                    </li>
                                    <li>
                                        📩 活動結束後，官方將以
                                        電話／LINE／系統訊息通知得獎者本人，同時在網站公告遮碼名
                                        單。請確保聯絡方式填寫正確並保持暢通。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q9｜如果發現有玩家作弊或異常儲值，會怎麼處理？
                                    </li>
                                    <li>
                                        🔎
                                        若經系統判定有異常（如：刷帳號、人頭儲值、異常裝置操作等），平台保留取消其活動
                                        參與資格與帳號處理權利，以維護活動公平性。
                                    </li>
                                </ul>
                                <ul class="text-lg pl-8 leading-loose">
                                    <li>
                                        Q10｜我在哪裡可以看到互動內容、門票福利細節？
                                    </li>
                                    <li>
                                        🗓
                                        請密切關注金金財寶娛樂城官方網站、粉絲團與
                                        LINE 群訊息，屆時將公布所有門票等級
                                        的福利內容與現場互動設計。
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped>
.event-QA-section ul {
    margin-bottom: 10px;
}
</style>
