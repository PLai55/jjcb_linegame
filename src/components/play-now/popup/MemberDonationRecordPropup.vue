<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ref, onMounted } from 'vue';
import Datepicker from 'vue3-datepicker';
import { donatehistory } from '@/api/club';
import { startOfDay, endOfDay, format } from 'date-fns';
const startDate = ref(new Date());
const endDate = ref(new Date());

const GuildGoldLog = [
    {
        type: '捐獻',
        amount: '+1,000元',
        balanceAfter: '5,500元',
        time: '2025/04/29 10:00'
    },
    {
        type: '提領',
        amount: '-2,500元',
        balanceAfter: '3,000元',
        time: '2025/04/29 11:15'
    },
    {
        type: '存入',
        amount: '+3,200元',
        balanceAfter: '6,200元',
        time: '2025/04/29 12:30'
    },
    {
        type: '捐獻',
        amount: '+1,000元',
        balanceAfter: '5,500元',
        time: '2025/04/29 10:00'
    },
    {
        type: '提領',
        amount: '-2,500元',
        balanceAfter: '3,000元',
        time: '2025/04/29 11:15'
    },
    {
        type: '存入',
        amount: '+3,200元',
        balanceAfter: '6,200元',
        time: '2025/04/29 12:30'
    },
    {
        type: '捐獻',
        amount: '+1,000元',
        balanceAfter: '5,500元',
        time: '2025/04/29 10:00'
    },
    {
        type: '提領',
        amount: '-2,500元',
        balanceAfter: '3,000元',
        time: '2025/04/29 11:15'
    },
    {
        type: '存入',
        amount: '+3,200元',
        balanceAfter: '6,200元',
        time: '2025/04/29 12:30'
    }
];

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
            )
        };
        const response = await donatehistory(payload);
        // console.log('response', response);
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
</script>

<template>
    <BasePopup :title="'捐獻紀錄'">
        <template #content>
            <div class="px-3">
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

                <div class="mb-2 flex justify-center">
                    <span
                        class="bg-[#5BC699] text-[#fff] px-6 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px]"
                    >
                        查詢
                    </span>
                </div>
                <div class="overflow-x-scroll">
                    <table
                        class="min-w-full table-auto border border-gray-300 text-center text-white mb-[100px]"
                    >
                        <thead class="bg-[#C1AB9C]">
                            <tr>
                                <th
                                    class="border text-sm p-1 whitespace-nowrap w-[25%]"
                                >
                                    異動類別
                                </th>
                                <th
                                    class="border text-sm p-1 whitespace-nowrap w-[25%]"
                                >
                                    異動金額
                                </th>
                                <th
                                    class="border text-sm p-1 whitespace-nowrap w-[25%]"
                                >
                                    異動後金額
                                </th>
                                <th
                                    class="border text-sm p-1 whitespace-nowrap w-[25%]"
                                >
                                    時間
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-[#fff]">
                            <tr
                                v-for="item in GuildGoldLog"
                                :key="item.type"
                                class="border-b text-[#333]"
                            >
                                <td class="border text-sm p-1 w-[25%]">
                                    {{ item.type }}
                                </td>
                                <td class="border text-sm p-1 w-[25%]">
                                    {{ item.amount }}
                                </td>
                                <td class="border text-sm p-1 w-[25%]">
                                    {{ item.balanceAfter }}
                                </td>
                                <td class="border text-sm p-1 w-[25%]">
                                    {{ item.time }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
