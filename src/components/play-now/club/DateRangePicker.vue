<script setup>
import { endOfDay, format, startOfDay } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import Datepicker from 'vue3-datepicker';

const date = new Date();
const startTime = defineModel('startTime');
const endTime = defineModel('endTime');
</script>
<template>
    <div class="w-full flex items-center justify-center gap-x-2 py-1 px-1">
        <Datepicker
            v-model="startTime"
            class="w-full rounded-lg text-xs font-bold px-1 py-2 club-info-board focus:outline-[#F16327]"
            style="color: #9da3ae; padding: 8px"
            :upper-limit="date"
            :locale="zhTW"
            :input-format="format(startOfDay(startTime), 'yyyy-MM-dd HH:mm:ss')"
        ></Datepicker>
        <span class="text-[#9DA3AE]">~</span>
        <Datepicker
            v-model="endTime"
            class="w-full rounded-lg text-xs font-bold px-1 py-2 club-info-board focus:outline-[#F16327]"
            style="color: #9da3ae; padding: 8px"
            :upper-limit="date"
            :locale="zhTW"
            :input-format="format(endOfDay(endTime), 'yyyy-MM-dd HH:mm:ss')"
        ></Datepicker>
    </div>
</template>
