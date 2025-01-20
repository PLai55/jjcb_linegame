<script setup>
import { ref, onMounted } from 'vue';
import CurrentCoin from '@/views/play-now/lobby/nav-views/charge/components/CurrentCoin.vue';
import { list } from '@/api/v1/gift';
import constant from '@/utils/constant';

const myGivenGiftList = ref([]);

const getGiftList = async () => {
    try {
        const result = await list({
            type: 'sent'
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            const list = result.data.data;
            if (list) {
                myGivenGiftList.value = list;
            }
        }
    } catch (err) {
        console.error(err);
    }
};
onMounted(async () => {
    await getGiftList();
});
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full content-wrapper text-[#fff] text-[13px]"
    >
        <div v-if="myGivenGiftList.length">
            <div
                class="title pb-1 mb-2 text-center w-[90%] mx-auto flex justify-between"
            >
                <div class="flex-1 basis-5">時間</div>
                <div class="flex-1 basis-10">暱稱</div>
                <div class="flex-1 basis-10">分數</div>
                <div class="flex-1">狀態</div>
            </div>
            <div
                v-for="item in myGivenGiftList"
                class="mb-1 w-[90%] text-center mx-auto flex justify-between"
            >
                <div class="flex-1 basis-5">
                    {{ item.createdAt }}
                </div>
                <div class="flex-1 basis-10">{{ item.name }}</div>
                <div class="flex-1 basis-10">{{ item.money }}</div>
                <div class="flex-1">{{ item.statusDesc }}</div>
            </div>
        </div>
        <div class="h-full flex justify-center items-center" v-else>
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
