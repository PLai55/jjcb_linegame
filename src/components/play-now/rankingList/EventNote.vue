<script setup>
const list = [
    '本活動僅限 VIP 2 以上會員參加，敬請留意。',
    '榜單將每 10 分鐘更新一次，並於每週一 00:00 進行全面更新與結算。',
    '若有多位玩家達成相同分數，則依照上榜時間的先後順序決定最終排名。',
    '活動獎勵將於結算後依序發送至遊戲信箱，請注意查收。',
    '娛樂城保留活動最終解釋權，若發現異常行為（如大量人頭帳號、異常 IP、同設備註冊等），平台有權取消獎勵並凍結相關帳號。',
    '金金財寶娛樂城保留隨時調整或終止本活動的權利，相關變更將會顯示於公告，恕不另行通知。'
];
</script>
<template>
    <div class="text-left">
        <span class="text-black text-shadow-white">注意事項</span>
        <ul class="list-decimal pl-4 text-white text-sm leading-relaxed">
            <li
                v-for="(item, index) in list"
                :key="`listItem__${index}`"
                class="text-shadow-bk"
            >
                {{ item }}
            </li>
        </ul>
    </div>
</template>
<style scoped></style>
