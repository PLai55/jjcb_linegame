<script setup>
import { ref, watch } from 'vue';
import Input from '@/components/data-entry/Input';

const props = defineProps({
    account: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const emit = defineEmits(['update:account', 'update:password']);

const account = ref(props.account);
const password = ref(props.password);

watch(account, (newValue) => {
    emit('update:account', newValue);
});

watch(password, (newValue) => {
    emit('update:password', newValue);
});
</script>

<template>
    <div class="w-full h-auto">
        <div>
            <Input type="text" label="帳號" v-model="account" />
        </div>
        <div class="mt-[24px]">
            <Input type="password" label="密碼" v-model="password" />
        </div>
    </div>
</template>
