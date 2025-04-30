<script setup>
const props = defineProps({
    activeTabProp: Number
});

const memberList = [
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
    <div class="max-w-[430px] px-6">
        <ul>
            <li
                v-for="member in memberList"
                :key="member.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img class="w-10 h-10" :src="member.avatar" alt="" />
                    <div class="w-full flex flex-col">
                        <div class="text-left">
                            <span class="text-white text-sm">
                                {{ member.name }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                {{ member.vip }}
                            </div>
                            <div
                                class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                            >
                                <span
                                    v-if="member.online"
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
                <div v-if="activeTabProp === 0">
                    <div class="text-white text-sm">最後登入</div>
                    <div class="text-white text-sm">{{ member.lastLogin }}</div>
                </div>
                <div v-else>
                    <div class="text-[#FCCA43] text-sm">貢獻值</div>
                    <div class="text-white text-sm">100000000</div>
                </div>
            </li>
        </ul>
    </div>
</template>
