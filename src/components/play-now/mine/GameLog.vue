<script setup>
import { log } from '@/api/game';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import Loading from '@/components/feedback/Loading.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { showReminder } from '@/components/play-now/popup/popupService';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { endOfDay, format, isAfter, startOfDay, subMonths } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { CalendarFold } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import Datepicker from 'vue3-datepicker';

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
    4534534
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
