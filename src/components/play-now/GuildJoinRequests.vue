<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAvatarStore } from '@/stores/useAvatarStore';

import { reviewlist, reviewallow, reviewreject } from '@/api/club';
const { getAvatar } = useAvatarStore();
const pendingReviewList = ref([]);
onMounted(async () => {
    try {
        const response = await reviewlist();
        pendingReviewList.value = response.data.data.pending_members;
        // console.log('api回傳', response);
    } catch (error) {
        console.error('Error:', error);
    }
});

const reject = async (pendingId) => {
    const payload = {
        pending_id: pendingId,
        reason: '不符合資格'
    };
    try {
        await reviewreject(payload);
    } catch (error) {
        console.log('error');
    }
};

const agree = async () => {
    const payload = {
        pending_id: pendingId
    };
    try {
        await reviewallow(payload);
    } catch (error) {
        console.log('error');
    }
};
</script>

<template>
    <div class="max-w-[430px] px-3">
        <ul>
            <li
                v-for="reviewList in pendingReviewList"
                :key="reviewList.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img
                        class="w-10 h-10"
                        :src="
                            getAvatar(reviewList.user_seq_id, reviewList.avatar)
                        "
                        alt=""
                    />
                    <div class="w-full flex flex-col">
                        <div class="text-left">
                            <span class="text-white text-sm">
                                {{ reviewList.nickname }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                vip
                                {{ reviewList.vip }}
                            </div>
                            <div
                                class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                            >
                                <span
                                    v-if="reviewList.is_online"
                                    class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                ></span>
                                <span
                                    v-else
                                    class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                ></span>
                                <span v-if="reviewList.is_online">在線</span>
                                <span v-else>離線</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <div
                        class="text-white text-sm bg-[#5BC699] px-4 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] whitespace-nowrap"
                        @click="agree(reviewList.id)"
                    >
                        通過
                    </div>
                    <div
                        class="text-[#FBC232] text-sm bg-[#B03C5E] px-4 py-2 rounded-full w-[50%] font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px] whitespace-nowrap"
                        @click="reject(reviewList.id)"
                    >
                        拒絕
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>
