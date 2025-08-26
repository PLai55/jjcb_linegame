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
        class="flex justify-center items-center flex-row relative w-full h-full rounded-[100px]"
    >
        <label
            v-if="!hideLabel"
            class="label flex justify-start items-start flex-col text-[18px] text-black font-extrabold"
        >
            {{ label }}
        </label>
        <input
            :type="type"
            :placeholder="`${placeholder}`"
            class="w-full h-full p-2 text-[12px] font-normal text-center tracking-[1px] text-black rounded-[100px] border border-[#8C533A] bg-[#fffff] placeholder:text-center focus:outline-[#F16327]"
            :class="{
                'placeholder:text-[#99999]': !disabled,
                'placeholder:text-black': disabled
            }"
            v-model="inputValue"
            @input="updateValue"
            :disabled="disabled"
        />
    </div>
</template>

<style scoped>
input {
    background-color: #fff;
}
input:focus {
    border-color: #9e8332;
    box-shadow: none;
}
</style>
