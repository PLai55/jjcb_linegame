<script setup>
import { format } from 'date-fns';
import { Lock } from 'lucide-vue-next';
import { onMounted } from 'vue';
const props = defineProps({
    pharseList: Array,
    isTimeRangeEvent: {
        type: Boolean,
        default: true
    }
});

const model = defineModel();
</script>

<template>
    <div
        class="w-full flex items-center flex-col gap-y-4 xl:flex-row xl:gap-y-0 gap-x-4"
        :class="$attrs.class"
    >
        <button
            type="button"
            v-for="(phase, index) in pharseList"
            :key="`step__${index}`"
            class="w-fit flex items-center justify-center gap-x-2 px-2 py-2 rounded-xl shadow-xl"
            :class="{
                'bg-[#9b2c33] text-white': model === phase.step,
                'bg-[#d1ab7c] text-white':
                    model !== phase.step && !phase.isLock,
                'bg-[#4e151a] text-[#7F7C7B]': phase.isLock
            }"
            :disabled="phase.isLock"
            @click="model = phase.step"
        >
            <div class="font-bold text-lg flex-1 flex gap-x-2 items-center">
                {{ phase.name }}
                <span
                    v-if="!phase.isLock && phase.startTime && phase.endTime"
                    class="text-sm"
                >
                    ({{
                        `${format(phase.startTime, 'MM/dd')} ~ ${format(phase.endTime, 'MM/dd')}`
                    }})
                </span>
            </div>
            <Lock v-if="phase.isLock" :size="20"></Lock>
        </button>
    </div>
</template>
