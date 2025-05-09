<script setup>
import { winlosereport } from '@/api/club';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ref, onMounted } from 'vue';
import Datepicker from 'vue3-datepicker';

import { IterationCcw, X } from 'lucide-vue-next';
import { startOfDay, endOfDay, format } from 'date-fns';
const startDate = ref(new Date());
const endDate = ref(new Date());
const MemberInput = ref('');
// 測試用先不刪除
// const memberBets = [
//     { name: '小明', betAmount: '1,000元', winOrLoseAmount: '+500元' },
//     { name: '小美', betAmount: '2,500元', winOrLoseAmount: '-1,000元' },
//     { name: '阿忠', betAmount: '3,200元', winOrLoseAmount: '+2,000元' },
//     { name: '婷婷', betAmount: '500元', winOrLoseAmount: '-500元' },
//     { name: '阿良', betAmount: '5,000元', winOrLoseAmount: '+1,200元' },
//     { name: '小花', betAmount: '800元', winOrLoseAmount: '-300元' },
//     { name: '阿傑', betAmount: '1,200元', winOrLoseAmount: '+600元' },
//     { name: '佩佩', betAmount: '3,000元', winOrLoseAmount: '-2,000元' },
//     { name: '阿德', betAmount: '6,600元', winOrLoseAmount: '+3,300元' },
//     { name: '淑芬', betAmount: '900元', winOrLoseAmount: '-900元' },

// ];
const memberBets = ref([]);
function ClearInput() {
    MemberInput.value = '';
}
const totalBet = ref(0);
const totalWinLose = ref(0);

onMounted(async () => {
    try {
        const payload = {
            limit: 100,
            start_time: format(
                startOfDay(startDate.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            end_time: format(
                endOfDay(endDate.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            target_nickname: '名子'
        };
        const response = await winlosereport(payload);
        // console.log('response', response);
        memberBets.value = response.data.data;

        totalBet.value = memberBets.value.reduce(
            (sum, item) => sum + Number(item.ya_sum),
            0
        );
        totalWinLose.value = memberBets.value.reduce(
            (sum, item) => sum + Number(item.de_sum),
            0
        );
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
</script>

<template>
    <BasePopup :title="'輸贏報表'">
        <template #content>
            <div class="px-4">
                <div class="flex gap-2 mb-2">
                    <Datepicker
                        v-model="startDate"
                        class="w-[100%] rounded-lg p-1"
                        style="color: #9da3ae"
                    ></Datepicker>
                    <span class="text-[#9DA3AE]">~</span>
                    <Datepicker
                        v-model="endDate"
                        class="w-[100%] rounded-lg p-1"
                        style="color: #9da3ae"
                    ></Datepicker>
                </div>

                <div class="mb-2 flex items-center justify-between">
                    <div class="relative w-[70%]">
                        <input
                            v-model="MemberInput"
                            type="text"
                            placeholder="請輸入會員名稱"
                            class="h-8 rounded-lg pl-2 w-full"
                        />
                        <X
                            class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                            @click="ClearInput"
                        />
                    </div>
                    <div
                        class="bg-[#5BC699] text-[#fff] px-3 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px]"
                    >
                        查詢
                    </div>
                </div>
                <div class="overflow-x-scroll h-[230px] overflow-y-scroll">
                    <table
                        class="min-w-full table-auto border border-gray-300 text-center text-white mb-[100px]"
                    >
                        <thead class="bg-[#C1AB9C]">
                            <tr>
                                <th class="px-4 py-2 border whitespace-nowrap">
                                    會員暱稱
                                </th>
                                <th class="px-4 py-2 border whitespace-nowrap">
                                    押注金額
                                </th>
                                <th class="px-4 py-2 border whitespace-nowrap">
                                    輸贏金額
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-[#fff]">
                            <tr
                                v-for="item in memberBets"
                                :key="item.name"
                                class="border-b text-[#333]"
                            >
                                <td class="px-4 py-2 border">
                                    {{ item.op_nickname }}
                                </td>
                                <td class="px-4 py-2 border">
                                    {{ item.ya_sum }}
                                </td>
                                <td class="px-4 py-2 border">
                                    {{ item.de_sum }}
                                </td>
                            </tr>
                        </tbody>
                        <tfoot class="bg-[#fff]">
                            <tr>
                                <td class="text-[#fff] px-4 py-2 bg-[#C1AB9C]">
                                    總計
                                </td>
                                <td class="text-[#333] px-4 py-2">
                                    {{ totalBet }}
                                </td>
                                <td class="text-[#333] px-4 py-2">
                                    {{ totalWinLose }}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
