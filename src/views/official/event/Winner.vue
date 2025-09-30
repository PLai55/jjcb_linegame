<script setup>
import { formatWithCommas } from '@/utils/common';
</script>
<template>
    <section class="w-full bg-white rounded-[20px] p-5 max-w-[1200px] mx-auto">
        <div class="flex flex-col gap-y-2 justify-center text-[#333333]">
            <h3 class="text-[#EF800B]">百家樂連勝王</h3>
            <p>活動時間：2025年09月30日 12:00:00－2025年11月04日 12:00:00</p>
            <p>活動內容：在金金財寶娛樂城任一百家樂中連贏即可獲得對應獎金。</p>
        </div>
        <div class="w-full py-5 px-0 min-[600px]:px-16">
            <table class="mx-auto w-full">
                <thead>
                    <tr>
                        <th>指定類別</th>
                        <th>單筆最低投注</th>
                        <th>連勝場數</th>
                        <th>獎金</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td rowspan="4">百家樂</td>
                        <td rowspan="4">{{ formatWithCommas(3000, 0) }}</td>
                        <td>5</td>
                        <td>888</td>
                    </tr>
                    <tr>
                        <td>8</td>
                        <td>5888</td>
                    </tr>
                    <tr>
                        <td>10</td>
                        <td>8888</td>
                    </tr>
                    <tr>
                        <td>15</td>
                        <td>88888</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="text-start text-[#EF800B] font-semibold">
            規則與注意事項
            <div class="w-full pl-[40px] pt-[10px]">
                <ul class="text-[#333333] text-sm">
                    <li class="list-decimal">
                        需在任何百家樂中單筆投注金額不低於3000。
                    </li>
                    <li class="list-decimal">
                        連勝間隔時間不得超過3分鐘，超過則不予計算。
                    </li>
                    <li class="list-decimal">
                        此優惠僅僅計算百家樂遊戲中在同一桌的「莊」/「閒」玩法，如果投注百家樂遊戲的其它玩法無論輸贏，連勝將無效，並重新計算。
                    </li>
                    <li class="list-decimal">
                        會員需在連勝當天12小時內主動向客服申請，申請方式可洽
                        <a
                            href="https://lin.ee/kotW071"
                            target="_blank"
                            class="text-[#0000FF]"
                        >
                            LINE官方
                        </a>
                        、
                        <a
                            href="https://www.facebook.com/goldent9453/"
                            target="_blank"
                            class="text-[#0000FF]"
                        >
                            FB粉絲團
                        </a>
                        、
                        <a
                            href="https://www.instagram.com/goldent9453/"
                            target="_blank"
                            class="text-[#0000FF]"
                        >
                            IG社群
                        </a>
                        私訊，逾期視同放棄活動資格。
                    </li>
                    <li class="list-decimal">
                        5. 遊戲過程中如出現和局，無須重新計算連勝次數。
                    </li>
                    <li class="list-decimal">
                        此活動一天內(00:00:00-23:59:59 GMT+8)僅能申請一次。
                    </li>
                    <li class="list-decimal">
                        本活動僅計算有效押碼量，無風險投注不列入有效押碼。
                    </li>
                    <li class="list-decimal">
                        無風險押碼包括(於百家樂同時押莊家及閒家，或輪盤，骰寶，龍虎鬥撲及其他等各式遊戲，同時押碼黑、紅、單、雙、大、小、比賽隊伍A、比賽隊伍B等)。
                    </li>
                    <li class="list-decimal">
                        每位玩家、每一住址、每一電子郵箱、每一電話號碼、相同支付卡及電腦環境、IP位址，僅限發獎一次。
                    </li>
                    <li class="list-decimal">
                        相關規範如有任何異動，本公司有權在任何時間修改、暫停或取消，無須特別通知並保留本活動最終解釋權。
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>
<style scoped>
.event-QA-section ul {
    margin-bottom: 10px;
}

table {
    th,
    td {
        border: 1px solid #d1d1d1;
        padding: 5px 0;
    }
    th {
        color: #ef800b;
    }
    td {
        color: #333333;
    }
}

@media screen and (max-width: 400px) {
    table {
        font-size: 14px;
    }
}
</style>
