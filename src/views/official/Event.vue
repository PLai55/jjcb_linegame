<script setup>
import BaseList from '@/components/official/BaseList.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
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
    },
    {
        label: '金寶推薦獎勵計畫',
        name: 'InviteReward',
        path: '/event/InviteReward'
    }
];

const router = useRouter();
const route = useRoute();
const { isLoggin } = storeToRefs(useUserInfoStore());
const { fetchAvatarList } = useAvatarStore();
const activeEvent = ref(null);

watch(
    () => activeEvent.value,
    (newEvent, oldEvent) => {
        if (!newEvent || newEvent.path === route.path) return;
        router.replace({ path: newEvent.path });
    },
    { immediate: true }
);

watch(
    () => route.path,
    (newPath, oldPath) => {
        const pathSegments = newPath.split('/');

        if (pathSegments.length > 2) {
            const eventName = pathSegments[2];
            const event = eventList.find((event) => event.name === eventName);

            if (event && event !== activeEvent.value) {
                activeEvent.value = event;
            }
        }
    },
    { immediate: true }
);

onMounted(async () => {
    if (isLoggin.value) {
        await fetchAvatarList();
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
