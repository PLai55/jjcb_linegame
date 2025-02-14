<script setup>
import { ref, onMounted, computed } from 'vue';
import { CalendarFold } from 'lucide-vue-next';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import Datepicker from 'vue3-datepicker';
import { zhTW } from 'date-fns/locale';
import { format, subMonths, startOfDay, endOfDay, isAfter } from 'date-fns';
import Loading from '@/components/feedback/Loading.vue';
import { log } from '@/api/game';
import constant from '@/utils/constant';
import { formatWithCommas } from '@/utils/common';
import { showReminder } from '@/components/play-now/popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';

const locale = { zhTW };

defineOptions({
    inheritAttrs: false
});

const emit = defineEmits(['componentLoaded']);

const pickStartDate = ref(startOfDay(new Date()));
const pickEndDate = ref(endOfDay(new Date()));
const isLoading = ref(false);

const oneMonthAgo = computed(() => subMonths(new Date(), 1)); // 計算 1 個月前的日期

// 搜尋結果
const searchList = ref([]);
const totalWinAmount = ref(0);
const totalFreeWinAmount = ref(0);

const getGameLog = async () => {
    if (!checkDate()) {
        return;
    }

    try {
        showLoading();
        const startTime = format(
            startOfDay(pickStartDate.value),
            "yyyy-MM-dd'T'HH:mm:ss'Z'"
        );

        const endTime = format(
            endOfDay(pickEndDate.value),
            "yyyy-MM-dd'T'HH:mm:ss'Z'"
        );

        const result = await log({
            start_time: startTime,
            end_time: endTime
        });

        const { code } = result.data;

        if (code === constant.ResponseCode.Success) {
            const { data } = result.data;

            const { totalWinLose, totalFreeWinLose, list } = data.reduce(
                (acc, log) => {
                    const score = Number(log.total_winlose);
                    const entry = {
                        userId: log.user_id,
                        nickName: log.nickname,
                        gameName: log.game_name,
                        score,
                        isFree: log.is_free
                    };

                    acc.list.push(entry);

                    if (log.is_free) {
                        acc.totalFreeWinLose += score;
                    } else {
                        acc.totalWinLose += score;
                    }

                    return acc;
                },
                { totalWinLose: 0, totalFreeWinLose: 0, list: [] }
            );

            totalWinAmount.value = totalWinLose;
            totalFreeWinAmount.value = totalFreeWinLose;
            searchList.value = list;
        }
    } catch (error) {
        console.error(error);
    } finally {
        hideLoading();
    }
};

const checkDate = () => {
    if (isAfter(pickStartDate.value, pickEndDate.value)) {
        showReminder('開始時間不可晚於結束時間');
        return false;
    }
    return true;
};

onMounted(async () => {
    await getGameLog();
    emit('componentLoaded');
});
</script>

<template>
    <!-- Search Condition -->
    <ul class="mt-[-10px] flex flex-col gap-3">
        <li class="info-box divider h-[80px]">
            <div class="content-wrapper">
                <div class="date-picker-wrapper">
                    <Datepicker
                        :model-value="pickStartDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center font-extra-bold"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                        @update:model-value="
                            (val) => (pickStartDate = startOfDay(val))
                        "
                    />
                    <p class="text-[14px]">00:00:00</p>
                </div>

                <p>～</p>
                <div class="date-picker-wrapper">
                    <Datepicker
                        :model-value="pickEndDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                        @update:model-value="
                            (val) => (pickEndDate = endOfDay(val))
                        "
                    />
                    <p class="text-[14px]">23:59:59</p>
                </div>

                <CalendarFold />
            </div>
        </li>

        <!-- <li class="info-box">
            <div class="content-wrapper dropdown">
                <GameBrandListMenu v-model:brandList="gameGroup" />
            </div>
        </li> -->

        <li>
            <div class="flex justify-center items-start flex-row">
                <!-- <div class="info-box">
                    <div class="content-wrapper dropdown">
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

<template #body>
                                <ul class="text-left pt-2 pb-2">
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
</dropdown-menu>
</div>
</div> -->

                <GenericBtn
                    class="mt-1.5 hover:cursor-pointer min-h-10"
                    :size="`small`"
                    :text="`搜尋`"
                    :color="`green`"
                    :btnFn="getGameLog"
                />
            </div>
        </li>
    </ul>
    <!-- 搜尋結果: 遊戲投注統計 -->
    <div
        v-if="searchList.length !== 0"
        class="my-6 p-2.5 rounded-lg bg-[#53333a] border border-[#ad98a1]"
    >
        <div
            class="flex flex-row items-center justify-between text-lg text- font-bold text-white text-center"
        >
            <span class="flex-1 text-center">遊戲</span>
            <span class="flex-1 text-center">勝負</span>
        </div>
        <div class="w-full h-full bg-[#723e4b] rounded-lg py-3 mb-3">
            <ul
                v-for="item in searchList"
                class="flex flex-row items-center justify-between text-sm text-[#452201] font-bold text-center"
            >
                <li class="flex-1 text-center text-[#e9d9ab]">
                    {{ item.gameName }}
                </li>
                <li
                    class="flex-1 text-center"
                    :class="item.score >= 0 ? 'text-white' : 'text-[#ff4040]'"
                >
                    {{
                        item.isFree
                            ? `${formatWithCommas(item.score, 2)} 幸運幣`
                            : `${formatWithCommas(item.score, 2)} 寶幣`
                    }}
                </li>
            </ul>
        </div>
        <div
            class="flex items-center justify-between text-[13px] text- font-bold text-white text-center"
        >
            <span class="flex-1 text-center text-[#e9d9ab] text-[15px]">
                總勝負：
            </span>
            <div class="flex flex-1 flex-col">
                <span
                    :class="
                        totalWinAmount >= 0 ? 'text-white' : 'text-[#ff4040]'
                    "
                >
                    {{ `${formatWithCommas(totalWinAmount, 2)} 寶幣` }}
                </span>
                <span
                    :class="
                        totalFreeWinAmount >= 0
                            ? 'text-white'
                            : 'text-[#ff4040]'
                    "
                >
                    {{ `${formatWithCommas(totalFreeWinAmount, 2)} 幸運幣` }}
                </span>
            </div>
        </div>
    </div>
    <p v-else class="my-10 text-white text-center">查無資料</p>
    <span class="text-white text-center mt-auto">僅供查詢近30天遊戲記錄</span>
    <Loading v-if="isLoading" />
</template>

<style scoped>
.divider {
    position: relative;

    &:after {
        content: '';
        display: block;
        position: absolute;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            90deg,
            rgba(255, 209, 139, 0) 0%,
            #b07458 50%,
            rgba(255, 209, 139, 0) 100%
        );
        bottom: 0;
    }
}

.info-box {
    color: #ffffff;
    width: 100%;
    padding: 8px 16px;
    border-radius: 32px;
    list-style-type: none;

    .content-wrapper {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: row;
        min-height: 40px;

        .date-picker-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
        }
    }

    .dropdown {
        background-color: #ffffff58;
        border-radius: 20px;
        padding: 10px;
        padding-bottom: 0;
        padding-top: 0;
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
