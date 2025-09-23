<script setup>
import { subClubList, winLoseReport } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { formatWithCommas } from '@/utils/common';
import { checkDate } from '@/utils/time';
import { endOfDay, format, startOfDay } from 'date-fns';
import { X } from 'lucide-vue-next';
import { computed, onMounted, ref, watch, defineModel } from 'vue';
import DateRangePicker from '../../club/DateRangePicker.vue';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const props = defineProps({
    clubInfo: {
        type: Object,
        required: true
    }
});
const { showReminder } = useReminderPopup();

const tableTh = ['會員暱稱', '押注金額', '輸贏金額', '打賞金額'];
const subTableTh = ['公會名', '輸贏金額', '打賞金額'];

const startTime = ref(new Date());
const endTime = ref(new Date());
const activeTab = ref(1);
const nicknameInput = ref('');
const clubNameInput = ref('');

const memberBets = ref([]);

const subClubs = ref([]);

const total = computed(() => {
    return memberBets.value.reduce(
        (acc, item) => {
            acc.bet += Number(item.ya_sum);
            acc.winLose += Number(item.de_sum);
            acc.donate += Number(item.donate_sum);
            return acc;
        },
        { bet: 0, winLose: 0, donate: 0 }
    );
});

const subListTotal = computed(() => {
    return subClubs.value.reduce(
        (acc, item) => {
            acc.winLose += item.winLose;
            acc.donate += item.donate_sum;
            return acc;
        },
        {
            winLose: 0,
            donate: 0
        }
    );
});

const validate = () => {
    if (!checkDate(startTime.value, endTime.value)) {
        return false;
    }
    return true;
};

const searchRecords = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (!validate()) {
        return;
    }
    showLoading();
    try {
        const payload = {
            limit: 100,
            start_time: format(
                startOfDay(startTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            end_time: format(
                endOfDay(endTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            target_nickname: nicknameInput.value
        };
        const resp = await winLoseReport(payload);

        const { data } = resp.data;
        memberBets.value = data || [];
    } catch (error) {
        console.error('Error:', error);
    } finally {
        nicknameInput.value = '';
        hideLoading();
    }
};

const searchSubClub = async () => {
    if (!validate()) {
        return;
    }

    showLoading();
    try {
        const payload = {
            start_time: format(
                startOfDay(startTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            ),
            end_time: format(
                endOfDay(endTime.value),
                "yyyy-MM-dd'T'HH:mm:ss'Z'"
            )
        };
        const resp = await subClubList(payload);

        const { data } = resp.data;
        const temp =
            data.reduce((arr, d) => {
                if (
                    d.club_name.includes(clubNameInput.value) &&
                    d.club_name !== props.clubInfo.name
                ) {
                    arr.push({
                        name: d.club_name,
                        winLose: d.de_sum,
                        donate_sum: d.donate_sum
                    });
                }
                return arr;
            }, []) || [];
        subClubs.value = temp;
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const openWinLoseTips = async () => {
    showReminder(
        '輸贏報表統計方式：<br>僅會計算會員加入公會後的遊玩紀錄<br>取加入時間的整點做為時間點<br><br>例：會員A於2025/05/05 13:14 加入公會<br>會從2025/05/05 13:15開始計算<br>該會員在2025/05/05 13:15之前的<br>遊玩紀錄皆不會被統計到輸贏報表內',
        { title: '溫馨提醒' }
    );
};
watch(
    () => activeTab.value,
    async (newVal) => {
        if (newVal === 2) {
            await searchSubClub();
        }
    }
);
</script>

<template>
    <BasePopup :title="'輸贏報表'" :with-close-UI="true">
        <template #icon>
            <img
                src="@/assets/images/play-now/tips.webp"
                class="w-4 h-4 cursor-pointer relative z-10"
                alt="Tips Icon"
                @click="openWinLoseTips()"
            />
        </template>
        <template #content>
            <div class="w-full flex flex-col gap-1 px-1 pb-4">
                <DateRangePicker
                    v-model:startTime="startTime"
                    v-model:endTime="endTime"
                />
                <template v-if="activeTab === 1">
                    <div
                        class="max-w-430 flex gap-x-1 items-center justify-between flex-wrap mt-1 min-[400px]:justify-center min-[400px]:gap-x-2"
                    >
                        <div class="relative w-[45%]">
                            <input
                                v-model="nicknameInput"
                                type="text"
                                placeholder="請輸入會員暱稱"
                                class="h-8 p-2 pl-3 w-full rounded-full border border-[#8C533A] placeholder:text-sm focus:outline-[#F16327]"
                            />
                            <X
                                v-if="nicknameInput.length !== 0"
                                class="absolute text-white bg-[#999999] rounded-full right-2 top-[50%] -translate-y-[50%] cursor-pointer w-[20px] h-[20px]"
                                @click="nicknameInput = ''"
                            />
                        </div>
                        <ClubButton
                            type="confirm"
                            text="查詢"
                            class="w-fit text-nowrap"
                            @click="searchRecords"
                        />
                        <div v-if="clubInfo.club_count !== 0">
                            <ClubButton
                                type="primary"
                                text="附屬公會"
                                class="w-fit text-nowrap"
                                @click="
                                    () => {
                                        setSound(normalBtnSound, isSoundsOpen);
                                        activeTab = 2;
                                    }
                                "
                            />
                        </div>
                    </div>
                </template>
                <template v-else>
                    <div
                        class="max-w-450 flex gap-x-1 items-center justify-between flex-wrap mt-1 min-[400px]:justify-center min-[400px]:gap-x-2"
                    >
                        <div class="relative w-[45%]">
                            <input
                                v-model="clubNameInput"
                                type="text"
                                placeholder="請輸入公會名"
                                class="h-8 p-2 pl-3 w-full rounded-full border border-[#8C533A] placeholder:text-sm focus:outline-[#F16327]"
                            />
                            <X
                                v-if="clubNameInput.length !== 0"
                                class="absolute text-white bg-[#999999] rounded-full right-2 top-[50%] -translate-y-[50%] cursor-pointer w-[20px] h-[20px]"
                                @click="clubNameInput = ''"
                            />
                        </div>
                        <ClubButton
                            type="confirm"
                            text="查詢"
                            class="w-fit text-nowrap"
                            @click="searchSubClub"
                        />
                        <ClubButton
                            type="primary"
                            text="回上一層"
                            class="w-fit text-nowrap"
                            @click="
                                () => {
                                    setSound(normalBtnSound, isSoundsOpen);
                                    activeTab = 1;
                                }
                            "
                        />
                    </div>
                </template>
                <div>
                    <div
                        class="overflow-scroll report-display-area mt-2 scroll-smooth max-w-[400px] mx-auto"
                    >
                        <!-- 輸贏報表 -->
                        <table
                            v-if="activeTab === 1"
                            class="w-full mx-auto my-2 table-auto border border-gray-300 text-center text-white px-2"
                        >
                            <thead class="bg-[#C1AB9C] sticky -top-[1px]">
                                <tr>
                                    <th
                                        v-for="(th, index) in tableTh"
                                        :key="`winLoseTableTh__${index}`"
                                        class="text-sm px-4 py-2 border whitespace-nowrap"
                                    >
                                        {{ th }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">
                                <tr
                                    v-for="item in memberBets"
                                    :key="item.name"
                                    class="text-xs border-b text-gray-800"
                                >
                                    <td class="px-4 py-2 border">
                                        {{ item.op_nickname }}
                                    </td>
                                    <td class="px-4 py-2 border">
                                        {{ formatWithCommas(item.ya_sum) }}
                                    </td>
                                    <td class="px-4 py-2 border">
                                        {{ formatWithCommas(item.de_sum) }}
                                    </td>
                                    <td class="px-4 py-2 border">
                                        {{ formatWithCommas(item.donate_sum) }}
                                    </td>
                                </tr>
                            </tbody>
                            <tfoot class="bg-white sticky bottom-0">
                                <tr>
                                    <td
                                        class="text-white text-sm font-bold px-4 py-2 bg-[#C1AB9C]"
                                    >
                                        總計
                                    </td>
                                    <td
                                        class="text-gray-800 text-xs font-bold px-4 py-2 border-x"
                                    >
                                        {{ formatWithCommas(total.bet) }}
                                    </td>
                                    <td
                                        class="text-gray-800 text-xs font-bold px-4 py-2 border-x"
                                    >
                                        {{ formatWithCommas(total.winLose) }}
                                    </td>
                                    <td
                                        class="text-gray-800 text-xs font-bold px-4 py-2 border-x"
                                    >
                                        {{ formatWithCommas(total.donate) }}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>

                        <!-- 附屬公會 -->
                        <table
                            v-else-if="subClubs.length > 0"
                            class="w-full mx-auto my-2 table-auto border border-gray-300 text-center text-white px-2 min-w-[400px]"
                        >
                            <thead class="bg-[#C1AB9C] sticky -top-[1px]">
                                <tr>
                                    <th
                                        v-for="(th, index) in subTableTh"
                                        :key="`subTableTh__${index}`"
                                        class="text-sm px-4 py-2 border whitespace-nowrap"
                                    >
                                        {{ th }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">
                                <tr
                                    v-for="(item, index) in subClubs"
                                    :key="`subClubItemIndex__${index}`"
                                    class="text-xs border-b text-gray-800"
                                >
                                    <td class="px-4 py-2 border">
                                        {{ item.name }}
                                    </td>
                                    <td class="px-4 py-2 border">
                                        {{ formatWithCommas(item.winLose) }}
                                    </td>
                                    <td class="px-4 py-2 border">
                                        {{ formatWithCommas(item.donate_sum) }}
                                    </td>
                                </tr>
                            </tbody>
                            <tfoot class="bg-white sticky bottom-0">
                                <tr>
                                    <td
                                        class="text-white text-sm px-4 py-2 bg-[#C1AB9C]"
                                    >
                                        總計
                                    </td>
                                    <td
                                        class="text-gray-800 text-xs font-bold px-4 py-2 border-x"
                                    >
                                        {{
                                            formatWithCommas(
                                                subListTotal.winLose
                                            )
                                        }}
                                    </td>
                                    <td
                                        class="text-gray-800 text-xs font-bold px-4 py-2 border-x"
                                    >
                                        {{
                                            formatWithCommas(
                                                subListTotal.donate
                                            )
                                        }}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                        <div
                            v-else
                            class="text-center mt-2 absolute top-{50%] left-[50%] translate-x-[-50%] translate-y-[50%]"
                        >
                            無附屬公會資料
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style scoped>
.report-display-area {
    max-height: calc(100vh - 280px);
    overflow: auto;
}

@media screen and (max-width: 400px) {
    .report-display-area {
        max-height: calc(100vh - 350px);
    }
}
</style>
