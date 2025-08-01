import { useReminderPopup } from '@/composables/useReminderPopup';
import { isAfter, lastDayOfWeek, subDays } from 'date-fns';

export const getLastWeekSunday = (date) => {
    if (!date) {
        return null;
    }
    const prevWeekDate = subDays(date, 7); // 當日的上一週
    const lastDate = lastDayOfWeek(prevWeekDate, { weekStartsOn: 1 }); // 上週的周日

    return lastDate;
};

export const checkDate = (start, end) => {
    const { showReminder } = useReminderPopup();
    if (isAfter(start, end)) {
        showReminder('開始時間不可晚於結束時間');
        return false;
    }
    return true;
};
