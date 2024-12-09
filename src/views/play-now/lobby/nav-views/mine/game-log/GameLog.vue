<script setup>
import { ref, watch, onMounted, defineAsyncComponent } from 'vue';
import { CalendarFold, ChevronDown, ChevronUp } from 'lucide-vue-next';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import Datepicker from 'vue3-datepicker';
import {
    format,
    startOfYesterday,
    endOfYesterday,
    startOfWeek,
    lastDayOfWeek,
    subWeeks,
    set
} from 'date-fns';
import InfoCardBasic from '@/components/data-display/InfoCardBasic';
import { myGameLog } from '@/api/member/my-game-data/myGameLog';
import { useAuthStore } from '@/stores/useAuthStore';
import DropdownMenu from 'v-dropdown-menu';
import GameBrandListMenu from './GameBrandListMenu';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('gameLimit', emit);

const authStore = useAuthStore();

const pickStartDate = ref(new Date());
const pickEndDate = ref(new Date());

// pickStartDate &  pickEndDate Format for API
const startTime = ref(`${format(new Date(), 'yyyy-MM-dd')} 00:00:00`);
const endTime = ref(`${format(new Date(), 'yyyy-MM-dd')} 23:59:59`);

const gameGroup = ref([]);

// 搜尋條件 (default: 今天)
// custom: 自訂, today: 今天, yesterday: 昨天, thisWeek: 本週, lastWeek: 上週, lastMonth: 上個月, thisMonth: 本月
const searchCondition = ref('today');
const displayCondition = ref('今天');
const searchConditionList = ref([
    { label: '今天', value: 'today' },
    { label: '昨天', value: 'yesterday' },
    { label: '本週', value: 'thisWeek' },
    { label: '上週', value: 'lastWeek' },
    { label: '本月', value: 'thisMonth' },
    { label: '上個月', value: 'lastMonth' },
    { label: '自訂', value: 'custom' }
]);
const isConditionDropdownOpen = ref(false);

const handleConditionSelected = (item) => {
    searchCondition.value = item.value;
};

// 搜尋結果
const searchAmount = ref({
    totalBetAmount: null,
    totalValidBetAmount: null,
    totalRebateAmount: null,
    totalPainLossAmount: null,
    totalWinAmount: null
});

const searchList = ref([]);
const searchListOpen = () => {
    console.log('searchListOpen');
};

const setMoreContent = (betList) => {
    console.log('setMoreContent:', betList);
    return defineAsyncComponent(() => import('./GameLogDailyContent.vue'));
};

const setSearchCondition = async (searchCondition) => {
    switch (searchCondition) {
        case 'today':
            pickStartDate.value = new Date();
            pickEndDate.value = new Date();
            return `setSuccess`;

        case 'yesterday':
            pickStartDate.value = startOfYesterday(new Date());
            pickEndDate.value = endOfYesterday(new Date());
            return `setSuccess`;

        case 'thisWeek':
            // 取得 本週第一天
            pickStartDate.value = startOfWeek(new Date());
            // 取得 本週最後一天
            pickEndDate.value = lastDayOfWeek(new Date());
            return `setSuccess`;

        case 'lastWeek':
            // 取得 七天前的日期
            // subWeeks 傳參: 從給定的日期，減去指定的週數
            const lastSevenDay = subWeeks(new Date(), 1);
            // 取得 上週最後一天
            pickStartDate.value = startOfWeek(lastSevenDay);
            // 取得 上週最後一天
            pickEndDate.value = lastDayOfWeek(lastSevenDay);
            return `setSuccess`;

        case 'thisMonth':
            // 取得 本月第一天
            pickStartDate.value = new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                1
            );
            // 取得 本月最後一天
            pickEndDate.value = new Date(
                new Date().getFullYear(),
                new Date().getMonth() + 1,
                0
            );
            return `setSuccess`;

        case 'lastMonth':
            // 取得 上個月第一天
            pickStartDate.value = new Date(
                new Date().getFullYear(),
                new Date().getMonth() - 1,
                1
            );
            // 取得 上個月最後一天
            pickEndDate.value = new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                0
            );
            return `setSuccess`;

        case 'custom':
            break;

        default:
            console.log('default');
            break;
    }
};

const onDatePickerChange = () => {
    // console.log('手動點擊日期選擇器: onDatePickerChange');
    searchCondition.value = 'custom';
    setSearchCondition('custom');
};

const searchGameLog = async () => {
    try {
        const token = authStore.token;
        const response = await myGameLog(
            token,
            startTime.value,
            endTime.value,
            gameGroup.value
        );

        if (response.status === 'ok') {
            // console.log('myGameLog API Response:', response);
            const data = response.data;
            searchAmount.value = {
                totalBetAmount: data.totalBetAmount,
                totalValidBetAmount: data.totalValidBetAmount,
                totalRebateAmount: data.totalRebateAmount,
                totalPainLossAmount: data.totalPainLossAmount,
                totalWinAmount: data.totalWinAmount
            };

            searchList.value = data.list;

            // mock data
            // if (searchList.value.length === 0) {
            //     console.log('searchList is empyt, set mock data');
            //     searchList.value = [
            //         {
            //             betDate: '2024-06-27',
            //             betList: [
            //                 {
            //                     betTime: '2024-06-27 00:06:50',
            //                     betAmount: 10,
            //                     winAmount: 0
            //                 },
            //                 {
            //                     betTime: '2024-06-27 00:06:50',
            //                     betAmount: 0,
            //                     winAmount: 10
            //                 },
            //                 {
            //                     betTime: '2024-06-27 00:05:50',
            //                     betAmount: 1,
            //                     winAmount: 0
            //                 }
            //             ]
            //         },
            //         {
            //             betDate: '2024-06-24',
            //             betList: [
            //                 {
            //                     betTime: '2024-06-24 00:06:50',
            //                     betAmount: 10,
            //                     winAmount: 0
            //                 },
            //                 {
            //                     betTime: '2024-06-24 00:06:50',
            //                     betAmount: 0,
            //                     winAmount: 10
            //                 },
            //                 {
            //                     betTime: '2024-06-24 00:05:50',
            //                     betAmount: 1,
            //                     winAmount: 0
            //                 }
            //             ]
            //         }
            //     ];
            // }
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

watch(pickStartDate, (newValue) => {
    startTime.value = `${format(newValue, 'yyyy-MM-dd')} 00:00:00`;
});

watch(pickEndDate, (newValue) => {
    endTime.value = `${format(newValue, 'yyyy-MM-dd')} 23:59:59`;

    if (newValue < pickStartDate.value) {
        alert('結束時間不可早於開始時間');
        pickEndDate.value = new Date();
    }

    // 結束日期不可超過今天，皆以今天為限
    if (newValue > new Date()) {
        pickEndDate.value = new Date();
    }
});

watch(searchCondition, (newValue) => {
    displayCondition.value = searchConditionList.value.find(
        (item) => item.value === newValue
    ).label;

    setSearchCondition(newValue);
});

watch(gameGroup, (newValue) => {
    console.log('gameGroup: ', newValue);
});

onMounted(async () => {
    // searchGameLog();
    emit('componentLoaded');
});
</script>

<template>
    <!-- Search Condition -->
    <ul class="pt-[16px]">
        <li class="info-box">
            <div class="content-wrapper">
                <div class="date-picker-wrapper">
                    <Datepicker
                        v-model="pickStartDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center font-extra-bold"
                        :upper-limit="new Date()"
                        :disabledTime="new Date()"
                        @update:model-value="onDatePickerChange"
                    />
                    <p class="text-[14px]">00:00:00</p>
                </div>

                <p class="mt-[10px]">～</p>
                <div class="date-picker-wrapper">
                    <Datepicker
                        v-model="pickEndDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center"
                        :upper-limit="new Date()"
                    />
                    <p class="text-[14px]">23:59:59</p>
                </div>

                <CalendarFold />
            </div>
        </li>

        <li class="info-box mt-[16px]">
            <div class="content-wrapper">
                <GameBrandListMenu v-model:brandList="gameGroup" />
            </div>
        </li>

        <li class="mt-[16px]">
            <div class="flex justify-between items-start flex-row">
                <div class="info-box">
                    <div class="content-wrapper">
                        <dropdown-menu
                            class="w-full relative"
                            closeOnClickOutside
                            @opened="isConditionDropdownOpen = true"
                            @closed="isConditionDropdownOpen = false"
                        >
                            <template #trigger>
                                <button
                                    class="w-full min-h-[40px] flex justify-between items-center flex-row"
                                >
                                    <span>{{ displayCondition }}</span>
                                    <ChevronDown
                                        v-show="
                                            isConditionDropdownOpen === false
                                        "
                                    />
                                    <ChevronUp
                                        v-show="
                                            isConditionDropdownOpen === true
                                        "
                                    />
                                </button>
                            </template>

                            <!-- <template #header>Dropdown Header</template> -->

                            <template #body>
                                <ul class="text-left">
                                    <li
                                        v-for="(
                                            item, index
                                        ) in searchConditionList"
                                        class="min-h-[24px]"
                                        @click="
                                            () => {
                                                handleConditionSelected(item);
                                            }
                                        "
                                    >
                                        <p
                                            :class="
                                                searchCondition === item.value
                                                    ? `current px-[12px]`
                                                    : ' px-[12px]'
                                            "
                                        >
                                            {{ item.label }}
                                        </p>
                                    </li>
                                </ul>
                            </template>

                            <!-- <template #footer>Dropdown Footer</template> -->
                        </dropdown-menu>
                    </div>
                </div>

                <GenericBtn
                    class="mt-[2px] ml-[24px] hover:cursor-pointer min-h-[40px]"
                    :size="`small`"
                    :text="`搜尋`"
                    :color="`green`"
                    :btnFn="searchGameLog"
                />
            </div>
        </li>
    </ul>

    <!-- Search Result -->
    <ul
        class="search-result-area w-full flex justify-center items-center flex-row px-0 pt-[12px]"
    >
        <li class="w-[32%]">
            <InfoCardBasic
                :title="searchAmount.totalBetAmount"
                :subTitle="`總投注`"
                :withBtn="false"
                :withIcon="false"
                :titleReverse="true"
            />
        </li>
        <li class="w-[32%] ml-[1%]">
            <InfoCardBasic
                :title="searchAmount.totalValidBetAmount"
                :subTitle="`有效投注`"
                :withBtn="false"
                :withIcon="false"
                :titleReverse="true"
            />
        </li>
        <li class="w-[32%] ml-[1%]">
            <InfoCardBasic
                :title="searchAmount.totalRebateAmount"
                :subTitle="`返利`"
                :withBtn="false"
                :withIcon="false"
                :titleReverse="true"
            />
        </li>
    </ul>

    <ul
        class="search-result-area w-full flex justify-center items-center flex-row px-0 pt-[12px]"
    >
        <li class="w-[59%]">
            <InfoCardBasic
                :title="searchAmount.totalPainLossAmount"
                :subTitle="`總盈虧`"
                :withBtn="false"
                :withIcon="false"
                :titleReverse="true"
            />
        </li>
        <li class="w-[59%] ml-[1%]">
            <InfoCardBasic
                :title="searchAmount.totalWinAmount"
                :subTitle="`總收益`"
                :withBtn="false"
                :withIcon="false"
                :titleReverse="true"
            />
        </li>
    </ul>

    <!-- 每日投注詳情 -->
    <div v-if="searchList.length !== 0" class="mb-[24px]">
        <ul v-for="(item, index) in searchList">
            <li class="pt-[12px]">
                <InfoCardBasic
                    :title="item.betDate"
                    :withBtn="false"
                    :withIcon="false"
                    :titleReverse="true"
                    :isAccordion="true"
                    :accordionDown="searchListOpen"
                    :moreContent="setMoreContent()"
                    :moreContentProps="{ betList: item.betList }"
                />
            </li>
        </ul>
    </div>
</template>

<style scoped>
.info-box {
    width: 100%;
    padding: 8px 16px;
    box-shadow:
        3px 8px 16px 0 rgba(255, 248, 228, 0.16),
        1px 1px 2px 0 rgba(255, 248, 228, 0.32),
        inset 1px 2px 4px 0 rgba(69, 34, 1, 0.24);
    background-color: rgba(69, 34, 1, 0.2);
    border-radius: 32px;
    list-style-type: none;

    .content-wrapper {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: row;
        min-height: 40px;
        border-bottom: 1px solid rgba(205, 194, 162, 0.48);

        .date-picker-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            padding-top: 6px;
        }
    }

    .text {
        font-size: 12px;
        font-weight: 500;
        font-stretch: 100%;
        color: #452201;
        text-shadow: 1px 1px 0 #fff8e4;

        justify-content: space-between;
        align-items: center;
        flex-direction: row;
    }
}

.v-dropdown-menu {
    .current {
        width: 100%;
        background-color: #45220133;
        border-radius: 32px;
    }
}
</style>
