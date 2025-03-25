<script setup>
import { useAvatar } from '@/composables/useAvatar';
import { formatWithCommas } from '@/utils/common';
import { computed } from 'vue';

const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});

const props = defineProps({
    rankList: {
        type: Array,
        default: () => []
    }
});

const emit = defineEmits(['searchUser']);

const { getAvatar } = useAvatar();
const topList = computed(() => {
    if (props.rankList.length === 0) return [];

    const list = props.rankList.slice(0, 3).map((player) => {
        const fileName = `icon_top${player.rank}.webp`;
        return {
            ...player,
            rankImg: icons[`/src/assets/images/play-now/${fileName}`]
        };
    });

    return list;
});

const otherList = computed(() => {
    if (props.rankList.length === 0) return [];

    const list = props.rankList.slice(3).map((player) => {
        return {
            ...player,
            rankImg: new URL(
                `@/assets/images/play-now/icon_top${player.rank}.webp`,
                import.meta.url
            )
        };
    });

    return list;
});
</script>

<template>
    <!-- 排名 & 累計分 -->
    <div class="flex justify-between items-center my-2 text-white">
        <div>目前排名：100</div>
        <div>
            累計贏分：
            <span class="text-yellow-400">
                {{ formatWithCommas(99.99) }}
            </span>
        </div>
    </div>
    <ul class="flex flex-col gap-y-2 min-h-fit max-h-72 w-full overflow-auto">
        <li
            v-for="player in topList"
            :key="player.seqId"
            class="flex items-center gap-x-2 cursor-pointer"
            @click="emit('searchUser', player.name)"
        >
            <!-- 名次 -->
            <img class="w-10 h-10" :src="player.rankImg" alt="" />
            <!-- 頭像 -->
            <img class="w-10 h-10" :src="getAvatar(player.seqId)" alt="" />
            <!-- 資訊 -->
            <div class="w-full flex flex-col items-center">
                <div class="w-full flex justify-between">
                    <span class="text-white text-shadow-bk">
                        {{ player.name }}
                    </span>
                    <span class="text-white text-shadow-bk">累計贏分</span>
                </div>

                <div class="w-full flex justify-between items-end">
                    <img
                        class="w-14"
                        src="@/assets/images/play-now/vip/vip-03.webp"
                        alt=""
                    />
                    <span class="text-yellow-400 text-shadow-bk text-lg">
                        {{ formatWithCommas(player.score) }}
                    </span>
                </div>
            </div>
        </li>
        <li
            v-for="player in otherList"
            :key="player.seqId"
            class="flex items-center gap-x-2 cursor-pointer"
        >
            <!-- 名次 -->
            <div
                class="flex items-center justify-center w-8 h-8 p-4 rounded-full bg-white text-black mx-1"
            >
                <span class="font-bold">{{ player.rank }}</span>
            </div>
            <!-- 頭像 -->
            <img class="w-10 h-10" :src="getAvatar(player.seqId)" alt="" />
            <!-- 資訊 -->
            <div class="w-full flex flex-col items-center">
                <div class="w-full flex justify-between">
                    <span class="text-white text-shadow-bk">
                        {{ player.name }}
                    </span>
                    <span class="text-white text-shadow-bk">累計贏分</span>
                </div>

                <div class="w-full flex justify-between items-end">
                    <img
                        class="w-14"
                        src="@/assets/images/play-now/vip/vip-03.webp"
                        alt=""
                    />
                    <span class="text-yellow-400 text-shadow-bk text-lg">
                        {{ formatWithCommas(player.score) }}
                    </span>
                </div>
            </div>
        </li>
    </ul>
</template>
