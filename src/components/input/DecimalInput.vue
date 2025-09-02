<script setup>
import { formatWithCommas } from '@/utils/common';
import { ref, watch, useAttrs } from 'vue';

const model = defineModel();
const attrs = useAttrs();
const isExternalUpdate = ref(false);
const inputValue = ref(attrs.placeholder);
const isPlaceholder = ref(true);

function cut2Decimal(val) {
    // 移除非數字與小數點
    let v = val.replace(/[^0-9.]/g, '');
    // 只允許一個小數點
    const firstDot = v.indexOf('.');
    if (firstDot !== -1) {
        v =
            v.substring(0, firstDot + 1) +
            v.substring(firstDot + 1).replace(/\./g, '');
    }
    // 最多只保留兩位小數
    if (v.includes('.')) {
        const [int, dec] = v.split('.');
        v = int + '.' + dec.substring(0, 2);
    }
    return v;
}

watch(model, (val) => {
    if (isExternalUpdate.value) {
        const displayVal =
            val === null || val === undefined || val === ''
                ? '0'
                : formatWithCommas(cut2Decimal(String(val)), 2);
        inputValue.value = displayVal;
    }
});

watch(
    () => inputValue.value,
    (val) => {
        isPlaceholder.value = val === attrs.placeholder;
    }
);

// 處理使用者輸入時，只允許小數兩位
const handleInput = (e) => {
    isExternalUpdate.value = false;
    let value = cut2Decimal(e.target.value);
    e.target.value = value;
    inputValue.value = value;
    model.value = value === '' || value === '.' ? 0 : parseFloat(value);
};

// 離開時格式化為千分位
const handleBlur = () => {
    isExternalUpdate.value = true;
    if (inputValue.value === '' || isNaN(Number(inputValue.value))) {
        inputValue.value = attrs.placeholder;
    } else {
        inputValue.value = formatWithCommas(cut2Decimal(inputValue.value), 2);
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
                class="w-full py-2 px-4 rounded-[100px] border-[#8C533A] border focus:outline-[#F16327] text-[#333333] pr-8"
                :class="{
                    'text-[#333333]': !isPlaceholder,
                    'text-[#999999]': isPlaceholder
                }"
                inputmode="numeric"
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
