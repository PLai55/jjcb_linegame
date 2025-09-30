<script setup>
import BaseList from '@/components/official/BaseList.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const eventList = [
    {
        label: '百家樂連勝王',
        name: 'winner',
        path: '/event/winner'
    },
    {
        label: '特惠禮包大放送',
        name: 'game_package',
        path: '/event/game_package'
    },
    {
        label: '您生日我送錢',
        name: 'birth_day_package',
        path: '/event/birth_day_package'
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

const setActivedEvent = (currentPath) => {
    const pathSegments = currentPath.split('/');

    if (pathSegments.length > 2) {
        const eventName = pathSegments[2];
        const event = eventList.find((event) => event.name === eventName);

        if (event && event !== activeEvent.value) {
            activeEvent.value = event;
        }
    }
};

watch(
    () => route.path,
    (newPath, oldPath) => {
        setActivedEvent(newPath);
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
    <section class="flex flex-col gap-y-4 w-full">
        <section
            class="2xl:w-4/5 flex flex-col w-[95%] mx-auto gap-10 pt-[150px]"
        >
            <div
                class="w-[200px] mx-auto min-[500px]:w-full flex flex-col min-[500px]:flex-row justify-center gap-x-8"
            >
                <button
                    v-for="(tab, index) in eventList"
                    :key="index"
                    class="mb-[10px]"
                    :class="
                        tab?.label === activeEvent.label ? 'actived ' : 'normal'
                    "
                    @click="() => (activeEvent = eventList[index])"
                >
                    {{ tab.label }}
                </button>
            </div>
            <RouterView />
        </section>
    </section>
</template>
<style scoped>
button {
    padding: 10px 15px;

    color: white;
    font-weight: 600;
    border-radius: 12px;
    box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
}
.normal {
    background-color: #d18953;
}
.actived {
    background-image: linear-gradient(to right, #ff784f, #ff432e);
}
</style>
