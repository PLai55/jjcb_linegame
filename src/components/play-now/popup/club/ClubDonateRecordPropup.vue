<script setup>
import { donateHistory } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { endOfDay, format, startOfDay } from 'date-fns';
import { onMounted, ref } from 'vue';
import DateRangePicker from '../../club/DateRangePicker.vue';

const talbeTh = ['異動類別', ' 異動金額', '異動後金額', '時間'];

const startTime = ref(new Date());
const endTime = ref(new Date());
const records = ref([]);

const getDonateRecords = async () => {
    showLoading();
    try {
        const payload = {
            limit: 100,
            start_time: format(
                startOfDay(startTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            end_time: format(
                endOfDay(endTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            )
        };

        const resp = await donateHistory(payload);

        const { data } = resp.data;
        if (data !== null) {
            const list = data.map((d) => {
                return {
                    type: d.type,
                    modifyAmount: d.add_amount,
                    afterAmount: d.after_amount,
                    createTime: d.create_time
                };
            });

            records.value = list;
        }
    } catch (err) {
        console.error('Error', err);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getDonateRecords();
});
</script>

<template>
    <BasePopup :title="'捐獻紀錄'">
        <template #content>
            <div class="flex flex-col gap-2 pb-4">
                <div class="flex justify-center">
                    <DateRangePicker
                        v-model:startTime="startTime"
                        v-model:endTime="endTime"
                    />
                </div>
                <div class="flex justify-center">
                    <ClubButton
                        type="primary"
                        text="查詢"
                        @click="getDonateRecords"
                    />
                </div>
                <div
                    v-if="records.length !== 0"
                    class="overflow-scroll h-80 px-1"
                >
                    <table
                        class="table-auto border border-gray-300 text-center text-white"
                    >
                        <thead class="bg-[#C1AB9C] sticky top-0">
                            <tr>
                                <th
                                    v-for="(th, index) in talbeTh"
                                    :key="`donateRecordsTh__${index}`"
                                    class="border text-sm p-1 whitespace-nowrap w-1/4"
                                >
                                    {{ th }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <tr
                                v-for="item in records"
                                :key="item.type"
                                class="border-b text-gray-700"
                            >
                                <td class="border text-sm p-1 w-1/4">
                                    {{ constant.ClubRecordType[item.type] }}
                                </td>
                                <td class="border text-sm p-1 w-1/4">
                                    {{ formatWithCommas(item.modifyAmount) }}
                                </td>
                                <td class="border text-sm p-1 w-1/4">
                                    {{ formatWithCommas(item.afterAmount) }}
                                </td>
                                <td class="border text-sm p-1 w-1/4">
                                    {{
                                        format(
                                            item.createTime,
                                            'yyyy-MM-dd HH:mm:ss'
                                        )
                                    }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="text-center text-white">查無資料</div>
            </div>
        </template>
    </BasePopup>
</template>
