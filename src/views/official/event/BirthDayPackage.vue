<script setup></script>
<template>
    <section class="w-full bg-white rounded-[20px] p-5 max-w-[1200px] mx-auto">
        <div class="flex flex-col gap-y-2 justify-center text-[#333333]">
            <h3 class="text-[#EF800B]">您生日我送錢！</h3>
            <p>活動時間：2025年09月30日 12:00:00－2026年03月31日 12:00:00</p>
            <p>活動內容：壽星當月累積儲值滿5,000，即可向客服申請66666禮金。</p>
        </div>
        <div class="w-full py-5 px-0 min-[600px]:px-16">
            <table class="mx-auto w-full">
                <tr>
                    <th>當月儲值額度</th>
                    <th>生日禮金</th>
                </tr>
                <tr>
                    <td>5,000以上</td>
                    <td>66666</td>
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
                        生日禮金每年每月限領取一次，需提供身分證正反面影片錄製5秒以上核實。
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
