<script setup>
import { endOfDay, startOfDay } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import Datepicker from 'vue3-datepicker';

const date = new Date();
const startTime = defineModel('startTime');
const endTime = defineModel('endTime');
</script>
<template>
    <div class="flex items-center gap-x-2">
        <Datepicker
            v-model="startTime"
            class="date-picker-input w-full rounded-lg p-1"
            style="color: #9da3ae"
            :upper-limit="date"
            :locale="zhTW"
        ></Datepicker>
        <span class="text-[#9DA3AE]">~</span>
        <Datepicker
            v-model="endTime"
            class="date-picker-input w-full rounded-lg p-1"
            style="color: #9da3ae"
            :upper-limit="date"
            :locale="zhTW"
        ></Datepicker>
    </div>
</template>
