<script setup>
import BaseList from '@/components/visuals/BaseList.vue';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const eventList = [
    {
        label: '柏金積分挑戰賽',
        name: 'BirkinChallenge',
        path: '/event/BirkinChallenge'
    },
    {
        label: '喜從天降！週週抽',
        name: 'WeeklyLottery',
        path: '/event/WeeklyLottery'
    }
];

/** 時程關係，跨頁面連進來 先登入取資料後才可以瀏覽 */
const router = useRouter();
const route = useRoute();

const activeEvent = ref(eventList[0]);

watch(
    () => activeEvent.value,
    () => {
        router.push({
            path: activeEvent.value.path
        });
    }
);
onMounted(() => {
    activeEvent.value = eventList.find((event) => event.path === route.path);
});
</script>
<template>
    <section class="flex flex-col gap-y-4">
        <img
            class="w-full pt-24"
            src="@/assets/images/event/birkin/banner_01.webp"
            alt=""
        />
        <section
            class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4"
        >
            <div class="w-full xl:w-1/4 xl:mt-28">
                <BaseList :list="eventList" v-model="activeEvent" />
            </div>
            <RouterView />
        </section>
    </section>
</template>
