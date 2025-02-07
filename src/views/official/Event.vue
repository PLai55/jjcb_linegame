<script setup>
import BaseList from '@/components/visuals/BaseList.vue';
import { lineLogin, getLineUserProfile } from '@/api/login/line';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { onBeforeMount, onMounted, ref, watch } from 'vue';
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
const uStore = useUserInfoStore();

const activeEvent = ref(eventList[0]);

const handleUserProfile = async (tokenResult) => {
    const accessToken = tokenResult.access_token;
    if (!localStorage.getItem('token')) {
        localStorage.setItem('token', JSON.stringify(tokenResult));
    }

    try {
        const response = await getLineUserProfile(accessToken);
        if (response.data) {
            uStore.setLineProfile(response.data);
            await handleLineLogin(tokenResult, response.data);
        }
    } catch (err) {
        console.error(err);
    }
};

const handleLineLogin = async (tokenResult, userProfile) => {
    const payload = {
        device_id: '',
        id_token: tokenResult.id_token,
        line_user_profile: {
            displayName: userProfile.displayName,
            userId: userProfile.userId,
            pictureUrl: userProfile.pictureUrl,
            statusMessage: userProfile.statusMessage
        },
        platform_code: '00000000-0000-0000-0000-000000000000'
    };

    try {
        const res = await lineLogin(payload);
        uStore.setOfficialProfile(res.data.data);
        uStore.isLoggin = true;

        localStorage.setItem('isLoggin', true);
    } catch (err) {
        console.error(err);
    }
};

watch(
    () => activeEvent.value,
    () => {
        router.push({
            path: activeEvent.value.path
        });
    }
);

onBeforeMount(async () => {
    const token = sessionStorage.getItem('token');
    if (token) {
        const parseToken = JSON.parse(token);
        await handleUserProfile(parseToken);
    } else {
        router.push({ path: '/login' });
    }
});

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
