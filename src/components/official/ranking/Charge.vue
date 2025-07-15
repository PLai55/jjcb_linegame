<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { computed, inject } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const rewardTheads = [
    '得獎排名',
    '暱稱',
    '儲值累計金額',
    '寶幣獎勵',
    '金王積分'
];
const rewards = ['50萬寶幣', '40萬寶幣', '30萬寶幣', '10萬寶幣', '5萬寶幣'];
const rewardMap = [
    { maxRank: 3, indexSwitch: (playerRank) => playerRank - 1 },
    { maxRank: 10, index: 3 },
    { maxRank: 20, index: 4 }
];
const rankListItem = {
    rank: undefined,
    integral: undefined,
    name: '-',
    rankImg: undefined,
    score: 0
};
const rankingScore = [
    '100分',
    '80分',
    '60分',
    '50分',
    '48分',
    '45分',
    '42分',
    '39分',
    '36分',
    '33分',
    '30分',
    '27分',
    '24分',
    '21分',
    '18分',
    '15分',
    '12分',
    '9分',
    '6分',
    '3分'
];
const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});
const rankListData = inject('rankListData');
const rankType = inject('currentRankType');

const { officialProfile, isLoggin } = storeToRefs(useUserInfoStore());

function getAllRankList(rankingData, length) {
    let rankingAllData = rankingData;
    if (rankingData.length < length) {
        for (let i = rankingData.length; i < 20; i++) {
            rankingAllData.push({ ...rankListItem });
            rankingAllData[i].rank = i + 1;
            rankingAllData[i].integral = rankingScore[i];
        }
    }
    return rankingAllData;
}

function getUserRankingData(rankList) {
    let user;
    if (rankList[rankList.length - 1][0].rank === '未上榜') {
        user = rankList[rankList.length - 1][0];
        rankList.pop();
    } else {
        user = rankList.flat().find((item) => item.isSelf);
    }
    return user;
}

const list = computed(() => {
    if (rankListData.value.length === 0) return [];
    let user;
    const rankingList = [...rankListData.value];
    console.log(rankingList);
    if (isLoggin.value) {
        user = getUserRankingData(rankingList);
        console.log(user);
    }
    const list = getAllRankList(rankingList, 20).map((player) => {
        const fileName = `icon_top${player.rank}.webp`;
        let rewardIndex;
        for (const rule of rewardMap) {
            if (player.rank <= rule.maxRank) {
                rewardIndex = rule.indexSwitch
                    ? rule.indexSwitch(player.rank)
                    : rule.index;
                break;
            }
        }
        const listInfo = {
            ...player,
            reward: rewards[rewardIndex],
            rankImg: icons[`/src/assets/images/play-now/${fileName}`]
        };
        return listInfo;
    });
    if (user) list.push(user);
    console.log(list);

    return list;
});
</script>
<template>
    <div
        class="bg-wine-gradient text-white rounded-xl p-4 flex flex-col gap-y-2"
    >
        <div class="flex flex-col gap-y-2 text-left pb-4">
            <div>
                <span class="text-3xl font-bold pl-8">活動方式</span>
            </div>
            <SectionContent>
                <template #content>
                    <p class="pl-8 mb-4 text-lg">
                        《儲值榜》是金金財寶娛樂城推出的儲值挑戰賽。
                        <br />
                        活動期間內,只要玩家累積實際儲值金額,就能參與排行榜競賽。
                        <br />
                        每兩週結算一次,依照總儲值金額進行排名,有機會贏得豐厚獎勵與晉級資格!
                    </p>
                    <div
                        v-if="rankListData && rankListData.length"
                        class="official-table bg-gradient-caramel w-full max-h-[400px] xs:w-3/5 border mx-auto rounded-2xl overflow-auto mb-10"
                    >
                        <table class="table-auto w-full text-center text-white">
                            <thead>
                                <tr>
                                    <th
                                        v-for="(th, index) in rewardTheads"
                                        :key="`rewardThIndex__${index}`"
                                        class="font-bold text-xl py-3"
                                    >
                                        {{ th }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="player in list" :key="player.rank">
                                    <td class="py-3">
                                        <img
                                            v-if="player.rankImg"
                                            :src="player.rankImg"
                                            alt=""
                                            class="min-w-10 w-10 min-h-10 h-10 mx-auto"
                                        />
                                        <span
                                            v-else
                                            :class="[
                                                player.isSelf
                                                    ? 'text-indigo-600'
                                                    : 'text-white'
                                            ]"
                                        >
                                            {{ player.rank }}
                                        </span>
                                    </td>
                                    <td
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{ player.name }}
                                    </td>
                                    <td
                                        v-if="
                                            player.game &&
                                            rankType ===
                                                constant.RankListTab.BigWinner
                                        "
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{ player.game }}
                                    </td>
                                    <td
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{
                                            formatWithCommas(player.score) !==
                                            '0'
                                                ? formatWithCommas(player.score)
                                                : '-'
                                        }}
                                    </td>
                                    <td
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{
                                            player.reward ? player.reward : '-'
                                        }}
                                    </td>
                                    <td
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{ player.integral }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div
                        v-else
                        class="flex justify-center text-gray-500 text-3xl"
                    >
                        統計中...
                    </div>
                    <!-- <RankingTable
                        v-if="isLoggin"
                        :table-heads="rankingTheads"
                    />
                    <RewardTable :table-heads="rewardTheads" /> -->
                </template>
            </SectionContent>
        </div>
        <div class="flex flex-col text-left">
            <span class="text-3xl font-bold pl-8">注意事項</span>
            <SectionContent>
                <template #content>
                    <ul class="list-disc text-lg pl-8 leading-loose">
                        <li>
                            僅計入活動期間內實際入帳之儲值金額,不含贈點或其他活動加碼。
                        </li>
                        <li>
                            若儲值金額相同,則依完成時間排序,先達成者優先排名。
                        </li>
                        <li>
                            排行榜每日 00:00 更新,每兩週一 00:00 結算並重置。
                        </li>
                        <li>
                            嚴禁使用非法代儲、人頭帳號等手段參賽,平台保有審查與取消資格之權利。
                        </li>
                        <li>
                            活動獎勵將於結算後依序發送至遊戲信箱,請注意查收。
                        </li>
                        <li>
                            娛樂城保留活動最終解釋權,若發現異常行為(如大量人頭帳號、異常IP、同設備註冊等),平台有權取消獎勵並凍結相關帳號。
                        </li>
                    </ul>
                </template>
            </SectionContent>
        </div>
    </div>
</template>
