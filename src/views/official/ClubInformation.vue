<script setup>
import operate from '@/assets/data/operate.json';
import OperateRecursiveList from '@/components/official/operate/OperateRecursiveList.vue';
import AOS from 'aos';
import { onMounted } from 'vue';

const clubRulesTable = {
    headers: ['公會等級', '人數上限', `升級條件\n(公會金庫累積金幣)`],
    rows: [
        ['0', '100', '-'],
        ['1', '120', '金庫達10萬以上'],
        ['2', '140', '金庫達30萬以上'],
        ['3', '160', '金庫達60萬以上'],
        ['4', '180', '金庫達300萬以上'],
        ['5', '200', '金庫達1,000萬以上'],
        ['6', '250', '金庫達3,000萬以上'],
        ['7', '300', '金庫達4,500萬以上'],
        ['8', '350', '金庫達6,000萬以上'],
        ['9', '400', '金庫達8,000萬以上'],
        ['10', '500', '金庫達1億以上']
    ]
};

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
                公會說明
            </span>
        </section>
        <section
            data-aos="fade-up"
            data-aos-duration="1000"
            class="pt-10 pb-20"
        >
            <div
                class="lg:w-3/4 mx-auto flex flex-col px-6 lg:text-left lg:px-20"
            >
                <ul class="text-left">
                    <li class="mb-5">
                        <span class="font-bold text-[18px]">建立公會</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                無公會的玩家可建立公會
                            </li>
                            <li class="list-decimal ml-6">
                                玩家VIP等級必須達到6
                            </li>
                            <li class="list-decimal ml-6">
                                建立時需收取100萬寶幣
                            </li>
                        </ul>
                    </li>
                    <li class="mb-5">
                        <span class="font-bold text-[18px]">加入公會</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                VIP1以上的玩家才可申請加入公會
                            </li>
                            <li class="list-decimal ml-6">
                                未正式加入公會前，可同時申請多個不同的公會
                            </li>
                        </ul>
                    </li>
                    <li class="mb-5">
                        <span class="font-bold text-[18px]">退出公會</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                退出公會後，必須等到隔日才可再申請加入公會
                            </li>
                        </ul>
                    </li>
                </ul>
                <div class="overflow-x-auto">
                    <table class="table-auto w-full text-center mb-5">
                        <thead>
                            <tr>
                                <th
                                    v-for="(
                                        header, index
                                    ) in clubRulesTable.headers"
                                    :key="`header-${index}`"
                                    class="py-2 border border-gray-400 bg-coffee text-white text-[12px] min-[450px]:text-[16px]"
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
                                v-for="(row, rowIndex) in clubRulesTable.rows"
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
                <ul class="text-left">
                    <li class="mb-5">
                        <span class="font-bold text-[18px]">副會長</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                公會長可以指派一名副會長
                            </li>
                            <li class="list-decimal ml-6">
                                副會長擁有協助「審核/踢除」公會成員的權限
                            </li>
                        </ul>
                    </li>
                    <li><span class="font-bold text-[18px]">公會金庫</span></li>
                    <li class="mb-5">
                        <span class="font-bold text-[16px]">玩家捐獻：</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                公會會員可以自由捐獻指定金幣到「公會金庫」中
                            </li>
                            <li class="list-decimal ml-6">
                                藉由捐獻來拉近與公會、公會長之間的凝聚力
                            </li>
                        </ul>
                    </li>
                    <li class="mb-5">
                        <span class="font-bold text-[16px]">領取與分配：</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                公會會長可以自由提領、存入「公會金庫」中的金幣
                            </li>
                            <li class="list-decimal ml-6">
                                能分配給「指定會員」特定數量的金幣
                            </li>
                        </ul>
                    </li>
                    <li class="mb-5">
                        <span class="font-bold text-[16px]">回饋金幣：</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                每位公會成員進行遊戲時，會每日按照「回饋金幣比例」計算後增加至公會金庫中
                                <br />
                                ＊只有遊玩「電子、捕魚」類型的遊戲，才會計算回饋
                            </li>
                            <li class="list-decimal ml-6">
                                公會成員不透過「任何連結」進行儲值時所購買的寶幣
                                <br />
                                (不包含優惠加贈)也會按照「回饋金幣比例」計算後增加至公會金庫中
                            </li>
                        </ul>
                    </li>
                    <li class="mb-5">
                        <span class="font-bold text-[16px]">回饋條件：</span>
                        <ul class="font-normal">
                            <li class="list-decimal ml-6">
                                每次進行遊戲，最少要押注「50寶幣」以上才會計算回饋
                            </li>
                            <li class="list-decimal ml-6">
                                進行儲值時，則按照購買寶幣數量來進行計算
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </section>
    </section>
</template>
