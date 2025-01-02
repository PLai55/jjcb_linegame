<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { defineAsyncComponent } from 'vue';

const emit = defineEmits(['openPopupMidair']);
const entryCode = defineModel('entryCode');

const submit = () => {
    console.log('submit', entryCode.value);
    emit(
        'openPopupMidair',
        '溫馨提醒',
        defineAsyncComponent(
            () =>
                import(
                    '@/views/play-now/lobby/components/setting/GiftCodeSucess.vue'
                )
        )
    );
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="text-[18px]">請輸入兌換碼</div>
        <input type="text" placeholder="輸入兌換碼" v-model="entryCode" />
        <GenericBtn text="確定" :btn-fn="submit" color="green" size="small" />
    </div>
</template>

<style scoped>
input {
    height: 40px;
    padding: 0 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-sizing: border-box;
    background-color: #d5c1e4;
    text-align: center;
    color: #877191;
    &::placeholder {
        text-align: center;
        color: #877191;
    }
}
</style>
