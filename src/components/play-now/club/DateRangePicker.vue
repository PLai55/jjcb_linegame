<script setup>
import { endOfDay, format, startOfDay } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { useTemplateRef } from 'vue';
import Datepicker from 'vue3-datepicker';

const date = new Date();
const startTime = defineModel('startTime');
const endTime = defineModel('endTime');

const startDateRef = useTemplateRef('startDateRef');
const endDateRef = useTemplateRef('endDateRef');
const handleClose = (taret) => {
    const inputEl = taret?.$el?.querySelector('input');
    if (inputEl) {
        inputEl.blur();
    }
};
</script>
<template>
    <div class="w-full flex items-center justify-center gap-x-2 py-1">
        <Datepicker
            ref="startDateRef"
            v-model="startTime"
            class="max-w-430 w-full rounded-lg text-xs font-bold px-1 py-2"
            style="color: #9da3ae"
            :upper-limit="date"
            :locale="zhTW"
            :input-format="format(startOfDay(startTime), 'yyyy-MM-dd HH:mm:ss')"
            @closed="handleClose(startDateRef)"
        ></Datepicker>
        <span class="text-[#9DA3AE]">~</span>
        <Datepicker
            ref="endDateRef"
            v-model="endTime"
            class="max-w-430 w-full rounded-lg text-xs font-bold px-1 py-2"
            style="color: #9da3ae"
            :upper-limit="date"
            :locale="zhTW"
            :input-format="format(endOfDay(endTime), 'yyyy-MM-dd HH:mm:ss')"
            @closed="handleClose(endDateRef)"
        ></Datepicker>
    </div>
</template>
