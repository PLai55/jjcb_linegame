<script setup>
import weeklyReward from '@/assets/data/weeklyRward.json';
import EventNote from '@/components/official/event/EventNote.vue';
import EventPharse from '@/components/official/event/EventPharse.vue';
import EventTimeRange from '@/components/official/event/EventTimeRange.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import WeeklyLotteryRewardTable from '@/components/official/event/WeeklyLotteryRewardTable.vue';
import { addDays, getWeekOfMonth, isAfter, set, startOfWeek } from 'date-fns';
import { computed, reactive, ref } from 'vue';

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

const activePhase = ref(getWeekOfMonth(new Date()));

const rewardTableData = computed(() => {
    const currentWeek = activePhase.value - 1;

    if (eventPhase[currentWeek].isExpired) {
        return weeklyReward[activePhase.value];
    }

    const now = new Date();
    const thisWeekFirstDay = startOfWeek(now, { weekStartsOn: 0 });
    const thisSaturday = addDays(thisWeekFirstDay, 6);
    const saturdayNoon = set(thisSaturday, {
        hours: 12,
        minutes: 0,
        seconds: 0,
        milliseconds: 0
    });

    const isPastSaturdayNoon = isAfter(now, saturdayNoon);

    return isPastSaturdayNoon ? weeklyReward[activePhase.value] : [];
});
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventTimeRange
                :start-time="'2025/01/25 00:00:00'"
                :end-time="'2025/02/28 23:59:59'"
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
                                <div
                                    v-if="rewardTableData.length"
                                    class="w-full lg:w-1/2"
                                >
                                    <WeeklyLotteryRewardTable
                                        :table-data="rewardTableData"
                                    />
                                </div>
                                <div v-else>
                                    <img
                                        alt="not ready"
                                        class="m-auto block"
                                        src="@/assets/images/event/birkin/not_ready.webp"
                                        width="120"
                                        height="120"
                                    />
                                </div>
                            </div>
                        </template>
                    </SectionContent>
                </div>
                <EventNote />
            </div>
        </div>
    </section>
</template>
