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

console.log(myRankData);
</script>
<template>
    <div
        v-if="myRankData && myRankData.length"
        class="official-table w-full xs:w-3/5 border mx-auto rounded-2xl overflow-hidden mb-10"
    >
        <table
            class="bg-gradient-caramel table-auto w-full text-center text-white"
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
                <tr v-for="player in myRankData" :key="player.rank">
                    <td class="py-3 text-lg">{{ player.rank }}</td>
                    <td v-if="player.game" class="py-3 text-lg">
                        {{ player.game }}
                    </td>
                    <td class="py-3 text-lg">
                        {{
                            typeof player.score === 'number'
                                ? formatWithCommas(player.score)
                                : player.score
                        }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
