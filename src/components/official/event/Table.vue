<script setup>
const props = defineProps({
    tableData: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div
        class="bg-gradient-caramel border mx-auto rounded-2xl overflow-hidden mb-10"
        :class="$attrs.class"
    >
        <table class="table-auto w-full text-center text-white">
            <thead>
                <tr>
                    <th
                        v-for="(th, index) in props.tableData.tableHead"
                        :key="`tableThIndex__${index}`"
                        class="border-r border-white py-3 font-bold text-xl"
                    >
                        {{ th }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(reward, rIndex) in props.tableData.rewards"
                    :key="`reward__${rIndex}`"
                >
                    <td
                        class="border-r border-t border-white py-3 text-lg text-shadow-md"
                    >
                        {{ reward.rankRange }}
                    </td>
                    <td class="border-t border-white text-lg text-shadow-md">
                        {{ reward.reward }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
