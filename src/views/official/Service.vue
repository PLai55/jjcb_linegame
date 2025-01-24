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
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import router from '@/router';
const route = useRoute();
const serviceList = [
    {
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
    /** 目前沒有APP或是APK供玩家下載，暫時隱藏 */
    // {
    //     label: '下載專區',
    //     tab: 'Downloads'
    // },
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

onMounted(() => {
    syncActiveTabWithRoute();
});

watch(() => route.query.tab, syncActiveTabWithRoute, { immediate: true });

watch(
    () => activeTab.value,
    (newTab) => {
        if (newTab?.tab !== route.query.tab) {
            router.replace({ query: { ...route.query, tab: newTab.tab } });
        }
    }
);

function syncActiveTabWithRoute() {
    const targetTab = serviceList.find((tab) => tab.tab === route.query.tab);
    activeTab.value = targetTab || serviceList[0];
}
</script>

<template>
    <div class="w-full lg:w-2/3 mx-auto pt-[200px]">
        <section class="w-full">
            <span class="text-5xl xs:text-6xl font-bold text-shadow-title">
                服務支援中心
            </span>
            <DividerMini />
            <div class="flex mx-auto w-full overflow-x-auto">
                <div
                    class="flex whitespace-nowrap justify-center min-w-max mx-auto overflow-auto"
                >
                    <Tabs :tab-list="serviceList" v-model="activeTab" />
                </div>
            </div>
            <hr class="border-softGreen" />
        </section>
        <section class="mx-auto px-4 pt-10">
            <h3 class="text-left">{{ activeTab.label }}</h3>
            <div class="my-10 pb-20">
                <component :is="activeTabComponent" />
            </div>
        </section>
    </div>
</template>

<style scoped></style>
