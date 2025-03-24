<script setup>
import { formatWithCommas } from '@/utils/common';
import { inject } from 'vue';

const props = defineProps({
    tableHeads: {
        type: Array,
        required: true
    }
});

const myRankData = inject('myRankData');
</script>
<template>
    <div
        v-if="myRankData && myRankData.length"
        class="official-table w-full xs:w-3/5 border mx-auto rounded-2xl overflow-hidden mb-10"
    >
        <table
            class="bg-gradient-softPink table-auto w-full text-center text-white"
        >
            <thead>
                <tr>
                    <th
                        v-for="(th, index) in props.tableHeads"
                        :key="`rankThIndex__${index}`"
                        class="font-bold text-xl py-3"
                    >
                        {{ th }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(user, index) in myRankData"
                    :key="`myRankingData__${index}`"
                >
                    <td class="py-3 text-lg">{{ user.name }}</td>
                    <td class="py-3 text-lg">
                        {{
                            typeof user.score === 'number'
                                ? formatWithCommas(user.score)
                                : user.score
                        }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
