<script setup></script>
<template>
    <section class="w-full bg-white rounded-[20px] p-5 max-w-[1200px] mx-auto">
        <div class="flex flex-col gap-y-2 justify-center text-[#333333]">
            <h3 class="text-[#EF800B]">特惠禮包大放送</h3>
            <p>活動時間：2025年09月30日 12:00:00－2025年11月04日 12:00:00</p>
            <p>
                活動內容：在金金財寶娛樂城商城可購買特惠禮包，每個帳號限購一次。
            </p>
        </div>
        <div class="w-full py-5 px-0 min-[600px]:px-16">
            <table class="mx-auto w-full">
                <tr>
                    <th>特惠禮包金額</th>
                    <th>寶幣數量</th>
                    <th>贈送寶幣數量</th>
                    <th>優惠%數</th>
                </tr>
                <tr>
                    <td>1,000</td>
                    <td>100000</td>
                    <td>20000</td>
                    <td>20%</td>
                </tr>
                <tr>
                    <td>5,000</td>
                    <td>500000</td>
                    <td>125000</td>
                    <td>25%</td>
                </tr>
                <tr>
                    <td>10,000</td>
                    <td>1000000</td>
                    <td>300000</td>
                    <td>30%</td>
                </tr>
            </table>
        </div>

        <div class="text-start text-[#EF800B] font-semibold">
            規則與注意事項
            <div class="w-full pl-[40px] pt-[10px]">
                <ul class="text-[#333333] text-sm">
                    <li class="list-decimal">
                        此活動不可與其他儲值優惠同時進行/領取。
                    </li>
                    <li class="list-decimal">
                        同一遊戲帳號，「僅限購買一次」同一特惠禮包。
                    </li>
                    <li class="list-decimal">
                        儲值⾦額以實際成功付款紀錄為準，使⽤第三⽅異常⽀付⼯具、取消付款者，將予以追溯其責任。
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
