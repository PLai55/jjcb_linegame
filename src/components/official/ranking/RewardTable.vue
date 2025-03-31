<script setup>
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { computed, inject } from 'vue';

const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});

const rankListData = inject('rankListData');
const rankType = inject('currentRankType');
const activeWeek = inject('activeWeek');

const props = defineProps({
    tableHeads: {
        type: Array,
        required: true
    }
});

const topList = computed(() => {
    if (rankListData.value.length === 0) return [];

    // 小數點第二位無條件進位
    const ceilTo2Decimal = (num) => {
        return Math.ceil(num * 100) / 100;
    };

    // 計算獎勵
    const calculateReward = (rank, score) => {
        switch (rank) {
            case 1:
                if (rankType.value === constant.RankListTab.Winning) {
                    return 200000;
                } else if (rankType.value === constant.RankListTab.BigWinner) {
                    return ceilTo2Decimal(score * 0.1);
                }
            case 2:
                if (rankType.value === constant.RankListTab.Winning) {
                    return 100000;
                } else if (rankType.value === constant.RankListTab.BigWinner) {
                    return ceilTo2Decimal(score * 0.08);
                }
            case 3:
                if (rankType.value === constant.RankListTab.Winning) {
                    return 50000;
                } else if (rankType.value === constant.RankListTab.BigWinner) {
                    return ceilTo2Decimal(score * 0.06);
                }
            default:
                return null;
        }
    };

    const list = rankListData.value.slice(0, 3).map((player) => {
        const fileName = `icon_top${player.rank}.webp`;
        return {
            ...player,
            reward: calculateReward(player.rank, player.score),
            rankImg: icons[`/src/assets/images/play-now/${fileName}`]
        };
    });

    return list;
});

const otherList = computed(() => {
    if (rankListData.value.length === 0) return [];

    return rankListData.value.slice(3);
});
</script>
<template>
    <div
        v-if="rankListData && rankListData.length"
        class="official-table bg-gradient-softPurple w-full max-h-[400px] xs:w-3/5 border mx-auto rounded-2xl overflow-auto mb-10"
    >
        <div class="py-2 text-2xl text-center text-white">{{ activeWeek }}</div>
        <table class="table-auto w-full text-center text-white">
            <thead>
                <tr>
                    <th
                        v-for="(th, index) in props.tableHeads"
                        :key="`rewardThIndex__${index}`"
                        class="font-bold text-xl py-3"
                    >
                        {{ th }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <!-- 前三名 -->
                <tr v-for="player in topList" :key="player.rank">
                    <td class="py-3">
                        <img
                            :src="player.rankImg"
                            alt=""
                            class="min-w-10 w-10 min-h-10 h-10 mx-auto"
                        />
                    </td>
                    <td class="text-lg">{{ player.name }}</td>
                    <td
                        v-if="
                            player.game &&
                            rankType === constant.RankListTab.BigWinner
                        "
                        class="text-lg"
                    >
                        {{ player.game }}
                    </td>
                    <td class="text-lg px-2">
                        {{ formatWithCommas(player.score) }}
                    </td>
                    <td
                        v-if="rankType !== constant.RankListTab.Rich"
                        class="text-lg"
                    >
                        <div
                            class="flex flex-wrap justify-center gap-x-2 items-center"
                        >
                            <img
                                src="@/assets/images/play-now/icon-coin-01.webp"
                                alt=""
                            />
                            <span>
                                {{ formatWithCommas(player.reward) }}
                            </span>
                        </div>
                    </td>
                </tr>
                <!-- 其他 -->
                <tr v-for="player in otherList" :key="player.rank">
                    <td class="py-3 text-lg">
                        {{ player.rank }}
                    </td>
                    <td class="text-lg">{{ player.name }}</td>
                    <td v-if="player.game" class="text-lg">
                        {{ player.game }}
                    </td>
                    <td class="text-lg" colspan="2">
                        {{ formatWithCommas(player.score) }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <div v-else class="flex justify-center text-gray-500 text-3xl">
        統計中...
    </div>
</template>
