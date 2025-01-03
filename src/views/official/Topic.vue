<script setup>
import DividerMini from '@/components/visuals/DividerMini';
import { ref } from 'vue';

const topicList = [
    {
        type: 0,
        label: '全部'
    },
    {
        type: 1,
        label: '老虎機'
    },
    {
        type: 2,
        label: '棋牌'
    },
    {
        type: 3,
        label: '競猜'
    },
    {
        type: 4,
        label: '反詐騙專區'
    }
];
const activeTab = ref(0);
</script>

<template>
    <div class="w-full pt-[200px]">
        <h1 class="title">主題介紹</h1>
        <DividerMini />
        <ul
            class="w-2/3 flex justify-center gap-x-8 border-b border-b-softGreen mt-10 mx-auto"
        >
            <li
                v-for="topic in topicList"
                :key="topic.type"
                class="relative after:absolute after:contents-[''] after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:bg-gradient-pinkRose after:w-20 after:h-2 after:rounded-t-xl after:hidden after:hover:block"
            >
                <button
                    class="block p-4 text-shadow-subtitle text-coffee text-[15px] font-extrabold"
                    @click="activeTab = topic.type"
                >
                    {{ topic.label }}
                </button>
            </li>
        </ul>
        <section>
            <ul class="w-2/3 flex flex-wrap justify-around">
                <li>
                    <a>
                        <img src="" alt="" />
                    </a>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped></style>
