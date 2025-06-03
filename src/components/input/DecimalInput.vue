<script setup>
import { formatWithCommas } from '@/utils/common';
import { ref, watch } from 'vue';

const model = defineModel();

const isExternalUpdate = ref(false);

const inputValue = ref('0');

watch(model, (val) => {
    if (isExternalUpdate.value) {
        inputValue.value =
            val === null || val === undefined || val === ''
                ? '0'
                : formatWithCommas(val, 2);
    }
});

// 處理僅允許數字、一個小數點、最多兩位小數
function cut2Decimal(val) {
    let v = val.replace(/[^0-9.]/g, '');
    const firstDot = v.indexOf('.');
    if (firstDot !== -1) {
        v =
            v.substring(0, firstDot + 1) +
            v.substring(firstDot + 1).replace(/\./g, '');
    }
    if (v.includes('.')) {
        const [int, dec] = v.split('.');
        v = int + '.' + dec.substring(0, 2);
    }
    return v;
}

const handleInput = (e) => {
    isExternalUpdate.value = false;
    let value = cut2Decimal(e.target.value);
    inputValue.value = value;
    model.value = value === '' || value === '.' ? 0 : parseFloat(value);
};

const handleBlur = () => {
    isExternalUpdate.value = true;
    if (inputValue.value === '' || isNaN(Number(inputValue.value))) {
        inputValue.value = '';
    } else {
        inputValue.value = formatWithCommas(inputValue.value, 2);
    }
};
</script>

<template>
    <div class="flex justify-center">
        <div class="relative">
            <input
                type="text"
                :value="inputValue"
                @input="handleInput"
                @blur="handleBlur"
                class="w-full rounded-lg py-2 px-4"
            />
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
