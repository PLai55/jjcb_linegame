<script setup>
const ReviewList = [
    {
        id: 1,
        avatar: 'https://static.9453vip.com/avatar/avatar_009.webp',
        name: '小小的郁南山',
        vip: 'vip2',
        online: true,
        lastLogin: '2025-04-20 22:26'
    },
    {
        id: 2,
        avatar: 'https://static.9453vip.com/avatar/avatar_005.webp',
        name: 'Tom',
        vip: 'vip1',
        online: false,
        lastLogin: '2025-04-18 09:00'
    }
];
</script>

<template>
    <div class="max-w-[430px] px-3">
        <ul>
            <li
                v-for="Review in ReviewList"
                :key="Review.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img class="w-10 h-10" :src="Review.avatar" alt="" />
                    <div class="w-full flex flex-col">
                        <div class="text-left">
                            <span class="text-white text-sm">
                                {{ Review.name }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                {{ Review.vip }}
                            </div>
                            <div
                                class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                            >
                                <span
                                    v-if="Review.online"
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
