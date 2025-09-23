<script setup>
import BaseList from '@/components/official/BaseList.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const eventList = [
    {
        label: '敬請期待',
        name: 'no_event',
        path: '/event/no_event'
    }
];

const router = useRouter();
const route = useRoute();
const isMorisawaKana = ref(false);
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

watch(
    () => route.path,
    (newVal) => {
        isMorisawaKana.value = newVal.includes('morisawa_kana');
    }
);

onMounted(async () => {
    if (isLoggin.value) {
        await fetchAvatarList();
    }
    isMorisawaKana.value = route.path.includes('morisawa_kana');
});
</script>
<template>
    <section
        class="flex flex-col gap-y-4 w-full px-24 pt-[150px] min-[400px]:px-5"
    >
        <!-- <img
            class="w-full pt-24"
            src="@/assets/images/event/birkin/banner_01.webp"
            alt=""
        /> -->
        <section class="w-full flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
            <!-- <div class="w-full xl:w-1/4 xl:mt-16 mb-5">
                <BaseList :list="eventList" v-model="activeEvent" />
            </div> -->
            <RouterView />
        </section>
    </section>
</template>
