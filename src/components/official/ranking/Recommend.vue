<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import PlayerRankList from '@/components/play-now/rankingList/PlayerRankList.vue';
import { formatWithCommas } from '@/utils/common';
import { computed, inject } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const rewardTheads = [
    '得獎排名',
    '暱稱',
    '成功推薦 儲值總金額',
    '累計積分',
    '寶幣獎勵',
    '金王積分'
];

const rewards = ['50萬寶幣', '40萬寶幣', '30萬寶幣', '10萬寶幣', '5萬寶幣'];
const rewardMap = [
    { maxRank: 3, indexSwitch: (playerRank) => playerRank - 1 },
    { maxRank: 10, index: 3 },
    { maxRank: 20, index: 4 }
];
const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});

const rankListData = inject('rankListData');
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
                        《推薦王榜》是金金財寶娛樂城推出的會員邀請挑戰賽。
                        <br />
                        玩家只要分享個人專屬推薦碼,邀請朋友完成註冊/綁定並儲值,每儲值滿$100得1積分,每儲值滿$200得2積分,以此類推
                        沒有上限。
                        <br />
                        每兩週結算一次,依據累積推薦積分高低決定排名,還有機會晉級金王總榜前十強!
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
                                        class="text-lg px-2"
                                        :class="[
                                            player.isSelf
                                                ? 'text-indigo-600'
                                                : 'text-white'
                                        ]"
                                    >
                                        {{
                                            formatWithCommas(
                                                player.score * 100,
                                                2
                                            ) !== '0'
                                                ? formatWithCommas(
                                                      player.score * 100,
                                                      2
                                                  )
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
                            被推薦者須在活動期間內首次綁定推薦碼,並完成最低儲值金額
                            100 元。
                        </li>
                        <li>若積分相同,將以達成時間排序,先完成者優先排名。</li>
                        <li>
                            排行榜每日 00:00 更新,每兩週一 00:00
                            結算與重置新一輪數據。
                        </li>
                        <li>
                            禁止使用假帳號、重複設備、異常
                            IP等違規行為,經查證將取消參賽 與得獎資格。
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
