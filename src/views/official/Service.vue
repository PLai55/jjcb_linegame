<script setup>
import DividerMini from '@/components/visuals/DividerMini';
import Tabs from '@/components/visuals/Tabs.vue';
import Terms from '@/views/official/components/service/Terms.vue';
import Privacy from '@/views/official/components/service/Privacy.vue';
import Rules from '@/views/official/components/service/Rules.vue';
import AntiFraud from '@/views/official/components/service/AntiFraud.vue';
import BanList from '@/views/official/components/service/BanList.vue';
import Downloads from '@/views/official/components/service/Downloads.vue';
import Documents from '@/views/official/components/service/Documents.vue';
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const serviceList = [
    {
        type: 0,
        label: '服務條款',
        tab: 'Terms'
    },
    {
        label: '隱私政策',
        tab: 'Privacy'
    },
    {
        label: '遊戲規章',
        tab: 'Rules'
    },
    {
        label: '詐騙宣導',
        tab: 'AntiFraud'
    },
    {
        label: '停權列表',
        tab: 'BanList'
    },
    {
        label: '下載專區',
        tab: 'Downloads'
    },
    {
        label: '申請文件',
        tab: 'Documents'
    }
];

const components = {
    Terms,
    Privacy,
    Rules,
    AntiFraud,
    BanList,
    Downloads,
    Documents
};

const activeTab = ref(serviceList[0]);

const activeTabComponent = computed(() => components[activeTab.value.tab]);
</script>

<template>
    <div class="w-full lg:w-2/3 mx-auto pt-[200px]">
        <section class="w-full">
            <h1 class="title">服務支援中心</h1>
            <DividerMini />
            <div class="flex mx-auto w-full overflow-x-auto">
                <div
                    class="flex whitespace-nowrap max-w-[600px] lg:max-w-full w-full"
                >
                    <Tabs :tab-list="serviceList" v-model="activeTab" />
                </div>
            </div>
            <hr class="border-softGreen" />
        </section>
        <section class="mx-auto pt-10">
            <h4 class="text-left">{{ activeTab.label }}</h4>
            <div>
                <component :is="activeTabComponent" />
            </div>
        </section>
    </div>
</template>

<style scoped></style>
