<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import DividerMini from '@/components/visuals/DividerMini';
import AOS from 'aos';
import OperateRecursiveList from '@/views/official/components/operate/OperateRecursiveList.vue';
import operate from '@/assets/data/operate.json';
import { computed, ref, onMounted } from 'vue';

const operateList = [
    {
        type: 0,
        label: '介面說明'
    },
    {
        type: 1,
        label: 'VIP說明'
    }
];
const VIPTable = {
    headers: [
        '項目',
        new URL('@/assets/images/play-now/vip/vip-00.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-01.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-02.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-03.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-04.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-05.png', import.meta.url),
        new URL('@/assets/images/play-now/vip/vip-06.png', import.meta.url)
    ],
    rows: [
        {
            項目: 'VIP 點數',
            'VIP 0': '-',
            'VIP 1': '綁訂手機門號',
            'VIP 2': '首次儲值',
            'VIP 3': '1,000 點',
            'VIP 4': '5,000 點',
            'VIP 5': '10,000 點',
            'VIP 6': '30,000 點'
        },
        {
            項目: '發財金',
            'VIP 0': '50,000 幸運幣',
            'VIP 1': '100,000 幸運幣',
            'VIP 2': '150,000 幸運幣',
            'VIP 3': '200,000 幸運幣',
            'VIP 4': '300,000 幸運幣',
            'VIP 5': '500,000 幸運幣',
            'VIP 6': '1,000,000 幸運幣'
        },
        {
            項目: '單日贈禮額度',
            'VIP 0': '-',
            'VIP 1': '僅限收禮',
            'VIP 2': '10 萬幸運幣',
            'VIP 3': '50 萬幸運幣',
            'VIP 4': '200 萬幸運幣',
            'VIP 5': '無上限',
            'VIP 6': '無上限'
        },
        {
            項目: '贈禮服務費',
            'VIP 0': '-',
            'VIP 1': '-',
            'VIP 2': '2%',
            'VIP 3': '2%',
            'VIP 4': '1.5%',
            'VIP 5': '1.5%',
            'VIP 6': '1%'
        },
        {
            項目: '會員期限',
            'VIP 0': '永久',
            'VIP 1': '永久',
            'VIP 2': '永久',
            'VIP 3': '二個月',
            'VIP 4': '二個月',
            'VIP 5': '二個月',
            'VIP 6': '二個月'
        },
        {
            項目: '私訊功能',
            'VIP 0': '不可',
            'VIP 1': '不可',
            'VIP 2': '可',
            'VIP 3': '可',
            'VIP 4': '可',
            'VIP 5': '可',
            'VIP 6': '可'
        }
    ]
};

const activeTab = ref(operateList[0]);

const activeTabTitle = computed(() => {
    return operateList[activeTab.value.type].label;
});

onMounted(() => {
    AOS.init();
});
</script>

<template>
    <section
        data-aos="fade-up"
        data-aos-duration="1500"
        class="w-full pt-[200px]"
    >
        <section class="w-2/3 mx-auto">
            <span class="text-5xl text-shadow-title font-bold xs:text-6xl">
                操作說明
            </span>
            <DividerMini />
            <div class="lg:w-1/3 flex justify-center mx-auto">
                <Tabs :tab-list="operateList" v-model="activeTab" />
            </div>
            <hr class="border-softGreen" />
        </section>
        <section
            data-aos="fade-up"
            data-aos-duration="1000"
            class="pt-10 pb-20"
            :key="activeTabTitle"
        >
            <div
                v-if="activeTabTitle === '介面說明'"
                class="lg:w-3/4 flex flex-col items-center lg:items-start lg:flex-row justify-between gap-y-10 lg:gap-y-0 lg:gap-x-10 lg:px-20 mx-auto"
            >
                <img
                    class="min-w-[300px] max-w-[25%] lg:w-1/4 h-fit"
                    src="@/assets/images/official/interface.webp"
                    alt=""
                />
                <OperateRecursiveList :items="operate[activeTabTitle]" />
            </div>
            <div
                v-else
                class="lg:w-3/4 mx-auto flex flex-col px-10 lg:text-left lg:px-20"
            >
                <OperateRecursiveList :items="operate[activeTabTitle]" />
                <p
                    class="text-coffee text-2xl text-shadow-subtitle font-bold mt-4 mb-2"
                >
                    詳細等級門檻、福利與時效
                </p>
                <p class="text-coffee text-shadow-subtitle px-4 lg:px-0">
                    請參考以下表格，了解每個 VIP
                    等級的門檻要求、專屬福利與有效期限：
                </p>
                <div class="overflow-x-auto">
                    <table class="table-auto w-full text-center mt-4">
                        <thead>
                            <tr>
                                <th
                                    v-for="(header, index) in VIPTable.headers"
                                    :key="`header-${index}`"
                                    class="py-2 border border-gray-400"
                                    :class="{
                                        'bg-coffee text-white': index === 0
                                    }"
                                >
                                    <span v-if="typeof header === 'string'">
                                        {{ header }}
                                    </span>
                                    <div
                                        class="flex justify-center items-center"
                                        v-else
                                    >
                                        <img
                                            class="w-28 h-20"
                                            :src="header"
                                            alt=""
                                        />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="(row, rowIndex) in VIPTable.rows"
                                :key="`row-${rowIndex}`"
                            >
                                <td
                                    v-for="(value, key) in row"
                                    :key="`row-${rowIndex}-${key}`"
                                    class="px-4 py-2 border border-gray-400"
                                    :class="{
                                        'bg-coffee text-white': key === '項目'
                                    }"
                                >
                                    {{ value }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    </section>
</template>

<style scoped></style>
