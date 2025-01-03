<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
    type: {
        type: String,
        required: false,
        default: 'text'
    },
    placeholder: {
        type: String,
        required: false,
        default: ''
    },
    label: {
        type: String,
        required: false,
        default: ''
    },
    hideLabel: {
        type: Boolean,
        default: false
    },
    modelValue: {
        type: String,
        default: ''
    },
    disabled: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['update:modelValue']);
const inputValue = ref(props.modelValue);

watch(
    () => props.modelValue,
    (newValue) => {
        inputValue.value = newValue;
    }
);

const updateValue = (event) => {
    emit('update:modelValue', event.target.value);
};
</script>

<template>
    <div
        class="flex justify-center items-center flex-row relative w-full h-full"
    >
        <label
            v-if="!hideLabel"
            class="label flex justify-start items-start flex-col text-[18px] text-[#bc8299] font-extrabold"
        >
            {{ label }}
        </label>
        <input
            :type="type"
            :placeholder="`${placeholder}`"
            class="w-full h-full p-2 text-[12px] font-normal text-center tracking-[1px] text-[#bc8299] rounded-[4px] border border-[#bc8299] bg-[#522b33] placeholder:text-[#bc8299] placeholder:text-center"
            v-model="inputValue"
            @input="updateValue"
            :disabled="disabled"
        />
    </div>
</template>

<style scoped>
input {
    outline: none;
}

input:focus {
    border-color: #9e8332;
    box-shadow: none;
}

input::placeholder {
    color: #bc8299;
}
</style>
