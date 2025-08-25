<script setup>
import BaseList from '@/components/official/BaseList.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { storeToRefs } from 'pinia';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const eventList = [
    {
        label: '禁忌之夜：佳奈的邀約',
        name: 'morisawa_kana',
        path: '/event/morisawa_kana'
    },
    {
        label: '名留金金 金王爭霸賽',
        subTitle: '★送純金獎牌+封王之夜邀請函★',
        name: 'gold',
        path: '/event/gold'
    },
    {
        label: '推薦王榜!上榜全靠隊友狠',
        subTitle: '★送50萬寶幣+純金VIP卡★',
        name: 'recommend',
        path: '/event/recommend'
    },
    {
        label: '儲值榜! 課長無情稱霸',
        subTitle: '★送50萬寶幣+純金VIP卡★',
        name: 'charge',
        path: '/event/charge'
    },
    {
        label: '幸運榜!手氣爆棚歐皇在哪',
        subTitle: '★送30萬寶幣★',
        name: 'lucky',
        path: '/event/lucky'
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
    <section class="flex flex-col gap-y-4">
        <img
            v-if="isMorisawaKana"
            class="w-full pt-24"
            src="@/assets/images/event/birkin/morisawa_kana_banner.webp"
            alt=""
        />
        <img
            v-else
            class="w-full pt-24"
            src="@/assets/images/event/birkin/banner_01.webp"
            alt=""
        />
        <section
            class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4"
        >
            <div class="w-full xl:w-1/4 xl:mt-16 mb-5">
                <BaseList :list="eventList" v-model="activeEvent" />
            </div>
            <RouterView />
        </section>
    </section>
</template>
