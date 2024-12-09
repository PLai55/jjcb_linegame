<script setup>
import { ref, onMounted } from 'vue';
import { memberLimit } from '@/api/member/my-game-data/memberLimit';
import { useAuthStore } from '@/stores/useAuthStore';

const authStore = useAuthStore();
const data = ref([]);

const getMemberLimit = async () => {
    try {
        const token = authStore.token;
        const response = await memberLimit(token);

        if (response.status === 'ok') {
            // console.log('memberLimit API Response:', response);
            data.value = response.data.list;

            // mock data
            // if (data.value.length === 0) {
            //     data.value = [
            //         {
            //             displayName: 'RC',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'AB',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'RC',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'AB',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'RC',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'AB',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'RC',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'AB',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'RC',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
            //         },
            //         {
            //             displayName: 'AB',
            //             limitGroupID: 4,
            //             name: '100-1W',
            //             desc: '限注: 100~10000',
            //             min_bet: '100.00',
            //             max_bet: '10000.00',
            //             updatedAt: '2024-06-24 10:24:03'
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
    getMemberLimit();
});
</script>

<template>
    <div
        class="max-w-[430px] max-h-[300px] w-full h-[80%] py-[24px] px-6px] overflow-y-auto"
    >
        <div class="w-full flex justify-center items-start flex-row">
            <p class="w-[20%]">廠商</p>
            <p class="w-[24%]">Min Bet</p>
            <p class="w-[24%]">Max Bet</p>
            <p class="w-[29%]">說明</p>
        </div>
        <ul
            v-for="(item, index) in data"
            class="flex justify-center items-center flex-col overflow-y-auto"
        >
            <li class="w-full flex justify-center items-start flex-row">
                <p class="w-[20%] bg-[#fde397] mt-[1%]">
                    {{ item.displayName }}
                </p>
                <p class="w-[24%] bg-[#fde397] ml-[1%] mt-[1%]">
                    {{ item.min_bet }}
                </p>
                <p class="w-[24%] bg-[#fde397] ml-[1%] mt-[1%]">
                    {{ item.max_bet }}
                </p>
                <p class="w-[29%] bg-[#fde397] ml-[1%] mt-[1%]">
                    {{ item.desc }}
                </p>
            </li>
        </ul>
    </div>
</template>

<style scoped></style>
