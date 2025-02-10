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

const router = useRouter();
const route = useRoute();

const activeEvent = ref(eventList[0]);

watch(
    () => activeEvent.value,
    () => {
        router.replace({
            path: activeEvent.value.path
        });
    },
    { immediate: true }
);
onMounted(() => {
    const pathSegments = route.path.split('/');

    if (pathSegments.length > 2) {
        const eventName = pathSegments[2];
        const event = eventList.find((event) => event.name === eventName);

        if (event) {
            activeEvent.value = event;
            return;
        }
        activeEvent.value = eventList[0];
    }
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
