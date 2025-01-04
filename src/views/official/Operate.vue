<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import DividerMini from '@/components/visuals/DividerMini';
import { ref } from 'vue';

const operateList = [
    {
        type: 0,
        label: '介面說明'
    },
    {
        type: 1,
        label: 'VIP說明'
    },
    {
        type: 2,
        label: '公會說明'
    }
];
const activeTab = ref(0);
</script>

<template>
    <section class="w-full pt-[200px]">
        <section class="w-2/3 mx-auto">
            <h1 class="title">操作說明</h1>
            <DividerMini />
            <div class="w-1/3 flex justify-center mx-auto">
                <Tabs :tab-list="operateList" v-model="activeTab" />
            </div>
            <hr class="border-softGreen" />
        </section>
    </section>
</template>

<style scoped></style>
