<script setup>
const props = defineProps({
    tableData: Array,
    tableHead: Array
});
</script>
<template>
    <div class="overflow-auto rounded-md">
        <table
            class="table-auto border-collapse border border-gray-400 w-full text-center"
        >
            <thead>
                <tr class="bg-orange-200 sticky top-0">
                    <th
                        v-for="(thItem, index) in props.tableHead"
                        :key="`thIndex__${index}`"
                        class="border border-gray-400 px-4 py-2 font-bold"
                    >
                        {{ thItem }}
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
                        {{ item.range }}
                    </td>
                    <td class="border border-gray-400 px-4 py-2">
                        {{ item.reward }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
