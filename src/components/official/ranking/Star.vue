<script setup>
import SectionContent from '@/components/official/event/SectionContent.vue';
import { useRankList } from '@/composables/useRankList';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import { computed, inject } from 'vue';
import EventNote from './EventNote.vue';

const rewardTheads = ['得獎排名', '暱稱', '儲值累計金額', '獎勵'];
const rewards = ['限量魅惑卡', ' 幻想告白卡', '入場特選卡'];

const { isLoggin } = storeToRefs(useUserInfoStore());
const rankListData = inject('rankListData');
const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});

const list = computed(() => {
    if (rankListData.value.length === 0) return [];

    const getRewards = (rank) => {
        if (!Number(rank)) {
            return '-';
        }

        const rankToIndex = rank - 1;
        if (rankToIndex < 10) {
            return rewards[0];
        } else if (rankToIndex < 25) {
            return rewards[1];
        } else {
            return rewards[2];
        }
    };

    const list = rankListData.value.map((player) => {
        const fileName = `icon_top${player.rank}.webp`;
        return {
            ...player,
            reward: getRewards(player.rank),
            rankImg: icons[`/src/assets/images/play-now/${fileName}`]
        };
    });

    return list;
});
</script>
<template>
    <div
        class="bg-wine-gradient text-white rounded-xl p-4 flex flex-col gap-y-2"
    >
        <div class="flex flex-col gap-y-2 text-left pb-4">
            <div>
                <span class="text-3xl font-bold pl-8">門票獲取條件</span>
            </div>
            <SectionContent>
                <template #content>
                    <ul class="mb-5 text-lg">
                        <li>
                            •
                            活動採雙門檻制度：必須同時達成指定排名＋達到對應儲值金額門檻，才具資格獲得門票。
                        </li>
                        <li>
                            • 所有門票等級皆適用下列排行榜計算規則與排除條件。
                        </li>
                    </ul>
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
                                        {{ formatWithCommas(player.score) }}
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
                </template>
            </SectionContent>
        </div>
        <div class="flex flex-col gap-y-2 text-left pb-4">
            <div>
                <span class="text-3xl font-bold pl-8">
                    排行榜計算與限制規則
                </span>
            </div>
            <SectionContent>
                <template #content>
                    <div class="ranking-rules-display-area">
                        <ul class="text-lg">
                            <li>1. 榜單計算單位</li>
                            <li>
                                •
                                排行榜採「新台幣」為統一計算單位，依實際入帳金額累積。
                            </li>
                            <li>
                                • 若使用外幣支付，將以入帳時的匯率換算後計入。
                            </li>
                        </ul>
                        <ul class="text-lg">
                            <li>2. 支付方式限制</li>
                            <li>
                                • 「電信小額付費」儲值不計入排行榜累積金額。
                            </li>
                        </ul>
                        <ul class="text-lg">
                            <li>3. 異常交易排除</li>
                            <li>
                                <ul class="text-lg">
                                    <li>
                                        <ul class="text-lg">
                                            <li>以下交易將不計入排行榜：</li>
                                            <li>• 退款或部分退款的交易</li>
                                            <li>
                                                •
                                                使用不正當方式獲得的金額（如盜刷、偽冒支付）
                                            </li>
                                            <li>
                                                •
                                                被平台判定為異常儲值或灌榜行為的交易
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                        <ul class="text-lg">
                            <li>4. 榜單更新規則</li>
                            <li>
                                •
                                排行榜每日更新一次（供系統計算使用），每週公告一次前
                                50 名匿榜單。
                            </li>
                            <li>
                                •
                                公告榜單僅供參考，最終排名將依活動結束後的實際入帳金額計算。
                            </li>
                        </ul>
                        <ul class="text-lg">
                            <li>5. 名額判定</li>
                            <li>
                                •
                                若兩名玩家入帳金額相同，將依最後一次儲值的完成時間先後排序，先完成者優先。
                            </li>
                            <li>
                                •
                                如最終排名因退款或違規等原因產生變動，以平台結算後名單為準。
                            </li>
                        </ul>
                        <ul class="text-lg">
                            <li>6. 平台最終解釋權</li>
                            <li>
                                •
                                平台保留更改、刪除排行榜資料的權利，並有權取消任何違規玩家之資格。
                            </li>
                        </ul>
                    </div>
                </template>
            </SectionContent>
        </div>
        <EventNote />
    </div>
</template>

<style scoped>
.ranking-rules-display-area {
    ul {
        display: flex;
        margin-bottom: 10px;
        flex-direction: column;
        li {
            ul {
                margin: 0px 10px;
            }
        }
    }
}
</style>
