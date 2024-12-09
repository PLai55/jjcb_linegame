<script setup>
import { ref, onMounted } from 'vue';
import { memberRebate } from '@/api/member/my-game-data/memberRebate';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const data = ref([]);

const getMemberRebate = async () => {
    try {
        const token = authStore.token;
        const response = await memberRebate(token);

        if (response.status === 'ok') {
            // console.log('memberRebate API Response:', response);
            data.value = response.data.list;

            // mock data
            // if (data.value.length === 0) {
            //     data.value = [
            //         {
            //             displayName: 'SUPER',
            //             rebate: '0.001000',
            //             updatedAt: '2024-06-24 11:08:29'
            //         },
            //         {
            //             displayName: 'DG',
            //             rebate: '0.000000',
            //             updatedAt: '2024-06-24 11:03:20'
            //         },
            //         {
            //             displayName: 'BNG',
            //             rebate: '0.000000',
            //             updatedAt: '2024-06-24 11:03:20'
            //         }
            //     ];

            //     console.log(data.value);
            // }
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    getMemberRebate();
});
</script>

<template>
    <div
        class="max-w-[430px] max-h-[300px] w-full h-[80%] py-[24px] px-6px] overflow-y-auto"
    >
        <div class="w-full flex justify-center items-start flex-row">
            <p class="w-[20%]">廠商</p>
            <p class="w-[39%]">退水</p>
            <p class="w-[39%]">時間</p>
        </div>
        <ul
            v-for="(item, index) in data"
            class="flex justify-center items-center flex-col overflow-y-auto"
        >
            <li class="w-full flex justify-center items-start flex-row">
                <p class="w-[20%] bg-[#fde397] mt-[1%]">
                    {{ item.displayName }}
                </p>
                <p class="w-[39%] bg-[#fde397] ml-[1%] mt-[1%]">
                    {{ item.rebate }}
                </p>
                <p class="w-[39%] bg-[#fde397] ml-[1%] mt-[1%]">
                    {{ item.updatedAt }}
                </p>
            </li>
        </ul>
    </div>
</template>

<style scoped></style>
