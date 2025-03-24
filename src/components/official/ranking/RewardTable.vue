<script setup>
import { formatWithCommas } from '@/utils/common';
import { inject } from 'vue';
const rankListData = inject('rankListData');

const props = defineProps({
    tableHeads: {
        type: Array,
        required: true
    }
});
</script>
<template>
    <div
        v-if="rankListData && rankListData.length"
        class="official-table w-full xs:w-3/5 border mx-auto rounded-2xl overflow-hidden mb-10"
    >
        <table
            class="bg-gradient-softPurple table-auto w-full text-center text-white"
        >
            <thead>
                <tr>
                    <th
                        v-for="(th, index) in props.tableHeads"
                        :key="`rewardThIndex__${index}`"
                        class="font-bold text-xl py-3"
                    >
                        {{ th }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(user, index) in rankListData"
                    :key="`user__${index}`"
                >
                    <td class="py-3 text-lg">{{ index + 1 }}</td>
                    <td class="py-3 text-lg">{{ user.name }}</td>
                    <td class="py-3 text-lg">
                        {{ formatWithCommas(user.score) }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <div v-else class="flex justify-center text-gray-500 text-3xl">
        統計中...
    </div>
</template>
