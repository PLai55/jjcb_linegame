<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAvatarStore } from '@/stores/useAvatarStore';

import { reviewlist } from '@/api/club';
const { getAvatar } = useAvatarStore();

onMounted(async () => {
    try {
        const response = await reviewlist();
        console.log('api回傳', response);
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
</script>

<template>
    <div class="max-w-[430px] px-3">
        <ul>
            <li
                v-for="member in memberList"
                :key="member.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img
                        class="w-10 h-10"
                        :src="getAvatar(member.user_seq_id, member.avatar)"
                        alt=""
                    />
                    <div class="w-full flex flex-col">
                        <div class="text-left">
                            <span class="text-white text-sm">
                                {{ member.nickname }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                vip
                                {{ member.vip }}
                            </div>
                            <div
                                class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                            >
                                <span
                                    v-if="member.is_online"
                                    class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                ></span>
                                <span
                                    v-else
                                    class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                ></span>
                                在線
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <div
                        class="text-white text-sm bg-[#5BC699] px-4 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] whitespace-nowrap"
                    >
                        通過
                    </div>
                    <div
                        class="text-[#FBC232] text-sm bg-[#B03C5E] px-4 py-2 rounded-full w-[50%] font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px] whitespace-nowrap font-bold"
                    >
                        拒絕
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>
