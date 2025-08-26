<script setup>
import { computed } from 'vue';

const props = defineProps({
    acitveTab: {
        type: Number,
        required: true
    }
});

const luckyNote = [
    '僅限 VIP2 以上會員參加。',
    '僅計入「電子遊戲」與「捕魚遊戲」中單筆爆擊金額(不含桌遊等其他類型)。',
    '排名依據為單筆中獎金額,金額相同時依爆擊時間排序。',
    '排行榜每日更新,每兩週一 00:00 結算並重置新週數據。',
    '禁止使用程式輔助、異常帳號、洗分等不當操作,平台有權取消資格。',
    '活動獎勵將於結算後依序發送至遊戲信箱,請注意查收。',
    '                            娛樂城保留活動最終解釋權,若發現異常行為(如大量人頭帳號、異常IP、同設備註冊等),平台有權取消獎勵並凍結相關帳號。'
];

const baseNote = [
    '本活動僅限 VIP 2 以上會員參加，敬請留意。',
    '榜單將每 10 分鐘更新一次，並於每週一 00:00 進行全面更新與結算。',
    '若有多位玩家達成相同分數，則依照上榜時間的先後順序決定最終排名。',
    '活動獎勵將於結算後依序發送至遊戲信箱，請注意查收。',
    '娛樂城保留活動最終解釋權，若發現異常行為（如大量人頭帳號、異常 IP、同設備註冊等），平台有權取消獎勵並凍結相關帳號。',
    '金金財寶娛樂城保留隨時調整或終止本活動的權利，相關變更將會顯示於公告，恕不另行通知。'
];

const note = computed(() => (props.acitveTab === 1 ? luckyNote : baseNote));
</script>
<template>
    <div class="text-left">
        <span class="text-[#873D00] font-bold mb-2 block">注意事項</span>
        <ul class="pl-4 text-[#7D523D] leading-relaxed list-decimal">
            <li
                v-for="(item, index) in note"
                :key="`listItem__${index}`"
                class="tracking-normal"
            >
                {{ item }}
            </li>
        </ul>
    </div>
</template>
<style scoped></style>
