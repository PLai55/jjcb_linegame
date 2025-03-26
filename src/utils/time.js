import { lastDayOfWeek, subDays } from 'date-fns';

export const getLastWeekSunday = (date) => {
    if (!date) {
        return null;
    }
    const prevWeekDate = subDays(date, 7); // 當日的上一週
    const lastDate = lastDayOfWeek(prevWeekDate, { weekStartsOn: 1 }); // 上週的周日

    return lastDate;
};
