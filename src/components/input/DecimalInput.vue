<script setup>
import { formatWithCommas } from '@/utils/common'; // 你自訂的格式化 function
import { ref } from 'vue';

const model = defineModel();

const displayValue = ref('0');

const handleChange = (e) => {
    const value = e.target.value;
    const formattedValue = formatWithCommas(value.replace(/[^0-9.]/g, ''), 2);

    displayValue.value = formattedValue;
    model.value = parseFloat(formattedValue.replace(/,/g, '')) || 0;
};
</script>

<template>
    <div class="flex justify-center">
        <div class="relative">
            <!-- 用 text 顯示千分位和小數點 -->
            <input
                type="text"
                :value="displayValue"
                class="w-full rounded-lg py-2 px-4"
                @change="handleChange"
            />
            <!-- 實際 v-model 綁定 -->
            <input
                v-bind="$attrs"
                v-model="model"
                type="number"
                class="hidden"
            />
            <slot name="icon"></slot>
        </div>
    </div>
</template>
