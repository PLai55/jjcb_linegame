<script setup>
import { ref, watch, onMounted, computed } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { endOfDay, format, isAfter, startOfDay, subMonths } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { CalendarFold } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import Datepicker from 'vue3-datepicker';
import { zhTW } from 'date-fns/locale';
import { format, startOfDay, endOfDay, subMonths, isAfter } from 'date-fns';
import { paymentLog } from '@/api/member';
import { showReminder } from '@/components/play-now/popup/popupService';
import Dropdown from '../other/Dropdown.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';

const locale = { zhTW };
defineOptions({
    inheritAttrs: false
});

const dropdownItems = [
    {
        label: '遊戲',
        isActived: true
    },
    {
        label: '儲值',
        isActived: false
    }
];

const props = defineProps({
    currentLog: {
        type: Number
    }
});

const activedDropdownItem = ref(dropdownItems[props.currentLog]);
const emit = defineEmits(['activedLog']);
const currentActivedLog = () => {
    emit('activedLog', activedDropdownItem.value.label);
};

const pickStartDate = ref(new Date());
const pickEndDate = ref(new Date());

// 搜尋結果
const searchList = ref([]);
const totalWinAmount = ref(0);

const oneMonthAgo = computed(() => subMonths(new Date(), 1)); // 計算 1 個月前的日期

const searchPaymentLog = async () => {
    if (!checkDate()) {
        return;
    }
    try {
        showLoading();
        const startTime = format(
            startOfDay(pickStartDate.value),
            'yyyy-MM-dd HH:mm:ss'
        );
        const endTime = format(
            endOfDay(pickEndDate.value),
            'yyyy-MM-dd HH:mm:ss'
        );

        const response = await paymentLog({
            startTime: startTime,
            endTime: endTime
        });

        if (response.data.code === 0) {
            searchList.value = response.data.data;
            totalWinAmount.value = response.data.data.length;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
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

watch(
    () => activedDropdownItem.value,
    () => {
        currentActivedLog();
    }
);

onMounted(async () => {
    await searchPaymentLog();
    emit('componentLoaded');
});
</script>

<template>
    <!-- Search Condition -->
    <ul class="mt-[-10px] flex flex-col gap-3">
        <li class="info-box h-[80px]">
            <div class="content-wrapper">
                <div class="date-picker-wrapper">
                    <Datepicker
                        v-model="pickStartDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center font-extra-bold"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                    />
                    <p class="text-[14px]">00:00:00</p>
                </div>

                <p>～</p>
                <div class="date-picker-wrapper">
                    <Datepicker
                        v-model="pickEndDate"
                        class="date-picker-input w-[100px] px-[6px] rounded-[6px] bg-[#45220133] text-[15px] text-center"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                    />
                    <p class="text-[14px]">23:59:59</p>
                </div>

                <Dropdown
                    :dropdown-list="dropdownItems"
                    v-model="activedDropdownItem"
                    @select="currentActivedLog"
                />
            </div>
        </li>

        <li>
            <div class="flex justify-center items-start">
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
                    class="mt-[6px] hover:cursor-pointer min-h-[40px]"
                    :size="`small`"
                    :text="`搜尋`"
                    :color="`green`"
                    :btnFn="searchPaymentLog"
                />
            </div>
        </li>
    </ul>
    <!-- 搜尋結果: 遊戲投注統計 -->
    <div
        v-if="searchList.length !== 0"
        class="mt-[24px] mb-[24px] px-[8px] py-[8px] rounded-[8px] bg-[#53333a] border-[1px] border-[#ad98a1]"
    >
        <div
            class="flex flex-row items-center justify-between text-[18px] text- font-bold text-white text-center"
        >
            <span class="flex-1 text-center">儲值</span>
            <span class="flex-1 text-center">點數</span>
        </div>
        <div
            class="w-full h-full bg-[#723e4b] rounded-[8px] py-[12px] mb-[12px]"
        >
            <ul
                v-for="item in searchList"
                class="flex flex-row items-center justify-between text-[14px] text-[#452201] font-bold text-center"
            >
                <li class="flex-1 text-center text-[#e9d9ab]">
                    {{ item.name }}
                </li>
                <li
                    class="flex-1 text-center"
                    :class="item.amount >= 0 ? 'text-white' : 'text-[#ff4040]'"
                >
                    {{ item.amount }}
                </li>
            </ul>
        </div>
        <div
            class="flex flex-row items-center justify-between text-[13px] text- font-bold text-white text-center"
        >
            <span class="flex-1 text-center">
                僅供查詢
                <p></p>
                30天儲值記錄,
                <p></p>
                最多能顯示100筆
            </span>
            <span class="flex-1 text-center text-[#e9d9ab] text-[15px]">
                筆數：{{ totalWinAmount }}
            </span>
        </div>
    </div>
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
