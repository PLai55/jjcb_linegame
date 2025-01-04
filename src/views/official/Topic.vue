<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import TopicCard from '@/components/topic/TopicCard.vue';
import DividerMini from '@/components/visuals/DividerMini';
import topicSummaries from '@/assets/json/topic-summaries.json';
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
const sortTopicSummaries = topicSummaries.sort((a, b) => b.id - a.id);
</script>

<template>
    <section class="w-full pt-[200px]">
        <section class="w-2/3 mx-auto">
            <h1 class="title">主題介紹</h1>
            <DividerMini />
            <div class="w-2/5 flex justify-around mx-auto">
                <Tabs :tab-list="topicList" v-model="activeTab" />
            </div>
            <hr class="border-softGreen" />
        </section>
        <section class="w-4/5 py-10 mx-auto">
            <ul class="flex gap-y-16 flex-wrap">
                <li
                    v-for="topic in sortTopicSummaries"
                    :key="`topicIndex__${topic.id}`"
                    class="w-1/3 px-8"
                >
                    <RouterLink :to="`/topic/${topic.id}`">
                        <TopicCard :topic-data="topic" />
                    </RouterLink>
                </li>
                <!-- <li class="w-1/3 px-8">
                    <RouterLink :to="`/topic/1`">
                        <TopicCard />
                    </RouterLink>
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li>
                <li class="w-1/3 px-8">
                    <TopicCard />
                </li> -->
            </ul>
        </section>
    </section>
</template>

<style scoped></style>
