<script setup>
import { ref, onMounted } from 'vue';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import { useAuthStore } from '@/stores/useAuthStore';
import { receivedGiftList } from '@/api/member/gift/receivedGiftList';

const authStore = useAuthStore();
const token = authStore.token;

const myReceivedGiftList = ref([]);
const page = ref(1);
const pageSize = ref(100);

onMounted(async () => {
    try {
        const response = await receivedGiftList(
            page.value,
            pageSize.value,
            token
        );
        // console.log('receivedGiftList response: ', response);

        if (response.status === 'ok') {
            myReceivedGiftList.value = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px]"
    >
        <div
            v-if="myReceivedGiftList.length"
            class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between"
        >
            <div class="flex-1 basis-5">時間</div>
            <div class="flex-1 basis-10">暱稱</div>
            <div class="flex-1 basis-10">分數</div>
            <div class="flex-1">狀態</div>
        </div>
        <div
            v-if="myReceivedGiftList.length"
            v-for="item in myReceivedGiftList"
            class="mb-1 w-[90%] text-center mx-auto flex justify-between"
        >
            <div class="flex-1 basis-10">{{ item.name }}</div>
            <div class="flex-1 basis-10">{{ item.money }}</div>
            <div class="flex-1">{{ item.statusDesc }}</div>
        </div>
        <div
            class="h-full flex justify-center items-center"
            v-if="myReceivedGiftList == null || myReceivedGiftList.length === 0"
        >
            <span class="mb-20">目前尚未有紀錄</span>
        </div>
    </div>
    <CurrentCoin />
</template>

<style scoped>
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}
</style>
