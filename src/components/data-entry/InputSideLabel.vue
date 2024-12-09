<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
    type: {
        type: String,
        required: false,
        default: 'text'
    },
    label: {
        type: String,
        required: false,
        default: ''
    },
    modelValue: {
        type: String,
        default: ''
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
        class="w-full h-auto flex justify-center items-center flex-row pt-[24px]"
    >
        <label
            class="w-[30%] label flex justify-start items-start flex-col text-[18px] text-[#452201] font-extrabold font-stretch-90 mb-[2px]"
        >
            {{ label }}
        </label>
        <div class="w-[70%] input-box h-[48px] relative">
            <input
                :type="type"
                :placeholder="`請輸入${label}`"
                class="text-left w-full h-full text-[14px] font-extrabold font-stretch-90 text-[#452201] py-0 px-[16px] rounded-[8px] border border-[#cdc2a2] bg-[#fff8e4]"
                v-model="inputValue"
                @input="updateValue"
            />
        </div>
    </div>
</template>

<style scoped>
.label {
    text-shadow: 1px 1px 0 #fff8e4;
}

input {
    text-shadow: 1px 1px 0 #fff8e4;
    outline: none;
}

input:focus {
    border-color: #9e8332;
    box-shadow: none;
}

input::placeholder {
    color: #cdc2a2;
}
</style>
