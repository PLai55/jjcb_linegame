<script setup>
import { cashboxHistory } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { checkDate } from '@/utils/time';
import { endOfDay, format, startOfDay } from 'date-fns';
import { onMounted, ref } from 'vue';
import DateRangePicker from '../../club/DateRangePicker.vue';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const tableTh = ['會員暱稱', '異動類別', '異動金額', '異動後金額', '時間'];

const startTime = ref(new Date());
const endTime = ref(new Date());

const records = ref([]);

const validate = () => {
    if (!checkDate(startTime.value, endTime.value)) {
        return false;
    }

    return true;
};

const getRecords = async () => {
    if (!validate()) {
        return;
    }
    setSound(normalBtnSound, isSoundsOpen);
    showLoading();
    try {
        const resp = await cashboxHistory({
            limit: 100,
            start_time: format(
                startOfDay(startTime.value),
                "yyyy-MM-dd'T'HH:mm:ss+08:00"
            ),
            end_time: format(
                endOfDay(endTime.value),
                "yyyy-MM-dd'T'HH:mm:ss+08:00"
            )
        });

        const { data } = resp.data;
        records.value = data || [];
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getRecords();
});
</script>

<template>
    <BasePopup :title="'金庫紀錄'" :with-close-UI="true">
        <template #content>
            <div class="w-full flex flex-col gap-1 pb-4">
                <DateRangePicker
                    v-model:startTime="startTime"
                    v-model:endTime="endTime"
                />
                <div class="flex justify-center mb-1">
                    <ClubButton
                        type="confirm"
                        text="查詢"
                        @click="getRecords"
                    />
                </div>
                <div
                    class="w-full cash-box-report-area max-w-[450px] mx-auto scroll-smooth"
                >
                    <div>
                        <table
                            class="table-auto border border-gray-300 text-center text-white w-full"
                        >
                            <thead class="bg-[#C1AB9C] sticky -top-[1px]">
                                <tr>
                                    <th
                                        v-for="(th, index) in tableTh"
                                        :key="`goldLogTableTh${index}`"
                                        class="border text-sm p-3 whitespace-nowrap"
                                    >
                                        {{ th }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">
                                <tr
                                    v-for="item in records"
                                    :key="item.type"
                                    class="border-b text-gray-800"
                                >
                                    <td class="border text-sm p-1">
                                        {{
                                            item.type ===
                                                constant.ClubOperateType
                                                    .Assign ||
                                            item.type ===
                                                constant.ClubOperateType
                                                    .ViceAllocation
                                                ? item.target_nickname
                                                : item.op_nickname
                                        }}
                                    </td>
                                    <td class="border text-sm p-1">
                                        {{ constant.ClubRecordType[item.type] }}
                                    </td>
                                    <td class="border text-sm p-1">
                                        {{ formatWithCommas(item.add_amount) }}
                                    </td>
                                    <td class="border text-sm p-1">
                                        {{
                                            formatWithCommas(item.after_amount)
                                        }}
                                    </td>
                                    <td class="border text-sm p-1">
                                        {{
                                            format(
                                                item.create_time,
                                                'yyyy-MM-dd HH:mm:ss'
                                            )
                                        }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
<style scoped>
.cash-box-report-area {
    max-height: calc(100vh - 350px);
    max-width: 400px;
    overflow: auto;
}
</style>
