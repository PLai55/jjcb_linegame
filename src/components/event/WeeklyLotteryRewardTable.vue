<script setup>
import { formatWithCommas } from '@/utils/common';

const props = defineProps({
    tableData: Array
});
</script>

<template>
    <div class="max-h-[400px] overflow-auto rounded-md">
        <table
            class="table-auto border-collapse border border-gray-400 w-full text-center"
        >
            <thead>
                <tr class="bg-orange-200 sticky top-0">
                    <th class="border border-gray-400 px-4 py-2 font-bold">
                        玩家暱稱
                    </th>
                    <th class="border border-gray-400 px-4 py-2 font-bold">
                        獎勵
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(item, index) in props.tableData"
                    :key="index"
                    class="bg-gray-100 odd:bg-white"
                >
                    <td class="border border-gray-400 px-4 py-2">
                        {{ item.nickname }}
                    </td>
                    <td class="border border-gray-400 px-4 py-2">
                        {{ formatWithCommas(item.reward, 2) }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
