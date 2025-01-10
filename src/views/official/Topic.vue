<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import TopicCard from '@/components/topic/TopicCard.vue';
import DividerMini from '@/components/visuals/DividerMini';
import topicSummaries from '@/assets/data/topic-summaries.json';
import AOS from 'aos';
import { computed, ref, onMounted } from 'vue';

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
        label: '休閒益智'
    }
];

const images = import.meta.glob('/src/assets/images/topic/*', {
    eager: true,
    import: 'default'
});

const sortTopicSummaries = topicSummaries
    .reduce((acc, topic) => {
        const resolvedImage = images[`/src/assets/images/topic/${topic.image}`];
        acc.push({ ...topic, resolvedImage });
        return acc;
    }, [])
    .sort((a, b) => b.id - a.id);

const activeTab = ref(topicList[0]);

const filterTopicList = computed(() => {
    if (activeTab.value.type === 0) {
        return sortTopicSummaries;
    }

    return sortTopicSummaries.filter(
        (topic) => topic.type === activeTab.value.type
    );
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
        <section class="lg:w-2/3 mx-auto">
            <span class="text-5xl xs:text-6xl font-bold text-shadow-title">
                主題介紹
            </span>
            <DividerMini />
            <div class="lg:w-3/5 flex justify-around mx-auto">
                <Tabs :tab-list="topicList" v-model="activeTab" />
            </div>
            <hr class="border-softGreen" />
        </section>
        <section class="lg:w-4/5 py-10 mx-auto px-4">
            <ul
                class="flex flex-col justify-center items-center lg:flex-row lg:flex-wrap gap-y-10 gap-x-4"
            >
                <li
                    v-for="topic in filterTopicList"
                    :key="`topicIndex__${topic.id}`"
                    class="w-full xs:w-2/3 lg:w-30 min-w-[350px]"
                >
                    <RouterLink :to="`/topic/${topic.id}`">
                        <TopicCard :topic-data="topic" />
                    </RouterLink>
                </li>
            </ul>
        </section>
    </section>
</template>
