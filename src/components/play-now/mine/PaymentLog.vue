<script setup>
import { ref, watch, onMounted, computed } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { endOfDay, format, isAfter, startOfDay, subMonths } from 'date-fns';
import Datepicker from 'vue3-datepicker';
import { zhTW } from 'date-fns/locale';
import { paymentLog } from '@/api/member';
import Dropdown from '../other/Dropdown.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const locale = { zhTW };
defineOptions({
    inheritAttrs: false
});

const { showReminder } = useReminderPopup();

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

const handleSearch = async () => {
    await searchPaymentLog();
};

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
            searchList.value = response.data.data.sort(
                (a, b) => new Date(b.createdtime) - new Date(a.createdtime)
            );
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
        <li class="info-box">
            <div class="content-wrapper">
                <div class="date-picker-wrapper mb-2 min-[400px]:mb-0">
                    <Datepicker
                        v-model="pickStartDate"
                        class="w-[100px] px-[6px] rounded-[6px] bg-[#FFEECB] text-[15px] text-center font-extra-bold text-black focus:outline-[#FFE69C]"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                    />
                    <p class="text-[14px] text-black">00:00:00</p>
                </div>

                <p class="text-black">～</p>
                <div class="date-picker-wrapper mb-2 min-[400px]:mb-0">
                    <Datepicker
                        v-model="pickEndDate"
                        class="w-[100px] px-[6px] rounded-[6px] bg-[#FFEECB] text-[15px] text-center text-black focus:outline-[#FFE69C]"
                        :upper-limit="new Date()"
                        :lower-limit="oneMonthAgo"
                        :locale="zhTW"
                    />
                    <p class="text-[14px] text-black">23:59:59</p>
                </div>
                <div
                    class="flex justify-center items-center flex-row gap-[20px]"
                >
                    <Dropdown
                        :dropdown-list="dropdownItems"
                        v-model="activedDropdownItem"
                        :bg-color="'#9A5D2A'"
                        @select="currentActivedLog"
                    />
                    <GenericBtn
                        class="hover:cursor-pointer min-h-[40px]"
                        :size="`small`"
                        :text="`搜尋`"
                        :color="`newLightGreen`"
                        :is-border-exist="true"
                        :btnFn="handleSearch"
                    />
                </div>
            </div>
        </li>
    </ul>
    <!-- 搜尋結果: 遊戲投注統計 -->
    <div
        v-if="searchList.length !== 0"
        class="mt-[24px] mb-[24px] px-[8px] py-[8px] rounded-[8px] bg-[#E5D5CB] border-[1px] border-[#ad98a1]"
    >
        <div
            class="flex flex-row items-center justify-between text-[16px] text-[#333333] font-bold text-center pb-1"
        >
            <span class="flex-1 text-center">儲值</span>
            <span class="flex-1 text-center">點數</span>
        </div>
        <div
            class="log-result-area w-full overflow-y-auto bg-linear-to rounded-lg py-3 mb-3 bg-[#F5ECE4] max-h-[250px] overflow-auto"
        >
            <ul
                v-for="item in searchList"
                class="flex flex-row items-center justify-between text-[14px] text-[#452201] font-bold text-center"
            >
                <li class="flex-1 text-center text-[#7D523D]">
                    {{ item.name }}
                </li>
                <li class="flex-1 text-center text-[#7D523D]">
                    {{ item.amount }}
                </li>
            </ul>
        </div>
        <div
            class="flex flex-col-reverse items-center justify-between text-[16px] text- font-bold text-center text-[#333333]"
        >
            <p class="flex-1 text-center text-[#7D523D]">
                30天儲值紀錄
                <br />
                最多能顯示100筆
            </p>
            <div
                class="w-full flex flex-row justify-between text-center text-[#333333] text-[15px] items-center"
            >
                <p class="w-[50%]">筆數：</p>
                <p class="w-[50%] text-[#7D523D]">
                    {{ totalWinAmount }}
                </p>
            </div>
        </div>
    </div>
    <div v-else class="mt-5 flex-col flex gap-5 font-bold text-[16px]">
        <p class="text-[#333333]">查無資料</p>
        <p class="text-[#333333]">僅供查詢近30天儲值紀錄</p>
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
    border-radius: 8px;
    list-style-type: none;
    background-image: linear-gradient(to bottom, #e1cec2, #d5bdaf);

    .content-wrapper {
        display: flex;
        justify-content: center;
        gap: 5px;
        align-items: center;
        flex-wrap: wrap;
        flex-direction: row;
        min-height: 40px;
        margin: 10px auto;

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

.log-result-area {
    height: 100%;
    max-height: calc(100vh - 450px);
    overflow: auto;
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
</style>
