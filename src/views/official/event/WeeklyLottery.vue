<script setup>
import { Lock } from 'lucide-vue-next';
import SectionContent from '../components/event/SectionContent.vue';
import { computed, reactive, ref } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import EventPharse from '@/views/official/components/event/EventPharse.vue';
import EventTimeRange from '../components/event/EventTimeRange.vue';
import EventNote from './EventNote.vue';

const events = [
    {
        name: '活動一. 階段積分挑戰賽',
        descriptions: [
            '每階段於 19 日 23:59 結束排行並結算積分，依名次派發獎勵，並於下一階段開始時更新條件。',
            '每階段積分獎勵如下：'
        ],
        rewards: [
            { rankRange: '第 1 ~ 20 名', reward: '1,000,000 寶幣' },
            { rankRange: '第 21 ~ 50 名', reward: '500,000 寶幣' },
            { rankRange: '第 51 ~ 100 名', reward: '200,000 寶幣' }
        ],
        style: 'bg-gradient-softPurple'
    },
    {
        name: '活動二. 總積分王者賽',
        descriptions: [
            '活動結束時，將五個階段的積分進行累計，根據總積分排行發放豐厚獎勵。',
            '總排行獎勵如下：'
        ],
        rewards: [
            { rankRange: '第 1 名', reward: '柏金包' },
            { rankRange: '第 2 ~ 20 名', reward: '1,000,000 寶幣' },
            { rankRange: '第 21 ~ 50 名', reward: '600,000 寶幣' },
            { rankRange: '第 51 ~ 100 名', reward: '300,000 寶幣' }
        ],
        style: 'bg-gradient-softPink'
    }
];

const eventPhase = reactive([
    {
        step: 1,
        isLock: true,
        isExpired: false,
        name: '第一周',
        startTime: '2025-01-25 00:00:00',
        endTime: '2025-01-31 23:59:59'
    },
    {
        step: 2,
        isLock: true,
        isExpired: false,
        startTime: '2025-02-01 00:00:00',
        endTime: '2025-02-07 23:59:59',
        name: '第二周'
    },
    {
        step: 3,
        isLock: true,
        isExpired: false,
        name: '第三周',
        startTime: '2025-02-08 00:00:00',
        endTime: '2025-02-14 23:59:59'
    },
    {
        step: 4,
        isLock: true,
        isExpired: false,
        name: '第四周',
        startTime: '2025-02-15 00:00:00',
        endTime: '2025-02-21 23:59:59'
    },
    {
        step: 5,
        isLock: true,
        isExpired: false,
        name: '第五周',
        startTime: '2025-02-22 00:00:00',
        endTime: '2025-02-28 23:59:59'
    }
]);

const activePhase = ref(null);
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventTimeRange
                :start-time="'2025/01/25 00:00:00'"
                :end-time="'2025/02/288 23:59:59'"
            />
            <EventPharse :pharseList="eventPhase" v-model="activePhase" />
            <div
                class="bg-gradient-purpleBlush border-2 border-lavenderBlush rounded-xl p-4 flex flex-col gap-y-2"
            >
                <div class="flex flex-col gap-y-2 text-left pb-4">
                    <div>
                        <span class="text-3xl font-bold pl-8">活動方式</span>
                    </div>
                    <SectionContent>
                        <template #content>
                            <ul class="list-decimal pl-4 py-2">
                                <li>
                                    活動期間內，每天遊戲累積時數達一小時，即可獲得當週抽獎資格。
                                </li>
                                <li>
                                    每週六中午
                                    12:00，隨機抽出多位符合條件的幸運金寶，贈送
                                    高額寶幣！
                                </li>
                                <li>
                                    中獎名單將於官網活動頁公告，金寶們別忘了查看自己的幸運時刻！
                                </li>
                            </ul>
                            <span class="text-2xl font-bold pl-4 py-2">
                                得獎名單
                            </span>

                            <div
                                class="flex justify-center items-center flex-col py-2"
                            >
                                <div>
                                    <img
                                        alt="not ready"
                                        class="m-auto block"
                                        src="@/assets/images/event/birkin/not_ready.png"
                                        width="120"
                                        height="120"
                                    />
                                </div>
                            </div>
                            <!--
                            <p class="text-lg pl-8 leading-loose mb-2">
                                活動分為五個階段，每階段將公佈專屬積分獲取條件，期間內完成條件即可累積積分。
                                <br />
                                積分在每個階段結束後不會清空，而是帶入下個階段繼續計算，最終於活動結束時依總積分進行排行結算並發放獎勵。
                            </p>

                            <div
                                v-for="(event, index) in events"
                                :key="`event__${index}`"
                                class="flex flex-col gap-y-2"
                            >
                                <span class="text-2xl font-bold pl-4">
                                    {{ event.name }}
                                </span>
                                <p
                                    v-for="(
                                        description, index
                                    ) in event.descriptions"
                                    :key="`description__${index}`"
                                    class="pl-8 text-lg"
                                >
                                    {{ description }}
                                </p>
                                <div
                                    class="w-full xs:w-2/5 border mx-auto rounded-2xl overflow-hidden mb-10"
                                >
                                    <table
                                        class="table-auto w-full text-center text-white"
                                        :class="event.style"
                                    >
                                        <thead>
                                            <tr>
                                                <th
                                                    class="border-r border-white py-3 font-bold text-xl"
                                                >
                                                    名次範圍
                                                </th>
                                                <th class="font-bold text-xl">
                                                    獎勵
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr
                                                v-for="(
                                                    reward, rIndex
                                                ) in event.rewards"
                                                :key="`reward__${rIndex}`"
                                            >
                                                <td
                                                    class="border-r border-t border-white py-3 text-lg text-shadow-md"
                                                >
                                                    {{ reward.rankRange }}
                                                </td>
                                                <td
                                                    class="border-t border-white text-lg text-shadow-md"
                                                >
                                                    {{ reward.reward }}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>-->
                        </template>
                    </SectionContent>
                </div>
                <EventNote />
            </div>
        </div>
    </section>
</template>
