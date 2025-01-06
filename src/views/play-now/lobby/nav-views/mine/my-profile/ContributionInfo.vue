<script setup>
import { ref, watch } from 'vue';

const contributions = [
    {
        contribution: 0,
        info: '新註冊玩家，沒有資訊參考'
    },
    {
        contribution: '1~59',
        info: '有不當行為遭檢舉或申訴或違反遊戲規章者 '
    },
    {
        contribution: '60~64',
        info: '剛開始遊戲的玩家 '
    },
    {
        contribution: '65~69',
        info: '較少互動或偶爾參加遊戲活動的玩家 '
    },
    {
        contribution: '70~89',
        info: '時常有互動或較頻繁參加遊戲活動的玩家 '
    },
    {
        contribution: '90以上',
        info: '良好互動與踴躍參加遊戲活動的玩家'
    }
];
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5 px-4">
        <table class="w-full h-full">
            <thead>
                <tr class="h-[50px]">
                    <th class="w-[20%]">貢獻度</th>
                    <th class="w-[70%]">狀態</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(contribution, index) in contributions"
                    :key="index"
                    class="h-[50px] text-center"
                >
                    <td>
                        {{ contribution.contribution }}
                    </td>
                    <td class="pl-8 pr-8">
                        {{ contribution.info }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
.wrapper {
    border: 1px solid #967fa1;
    overflow: hidden;
}

table {
    background-image: linear-gradient(to bottom, #c4b0d2, #957ea0);
    thead {
        background-color: #5c4264;
        color: #d3bfe2;
    }
    td {
        color: #302234;
        font-weight: bold;
        border: 1px solid #94649d;
    }
}
</style>
