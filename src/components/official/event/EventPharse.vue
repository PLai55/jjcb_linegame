<script setup>
import { format } from 'date-fns';
import { Lock } from 'lucide-vue-next';
import { onMounted } from 'vue';
const props = defineProps({
    pharseList: Array,
    isTimeRangeEvent: {
        type: Boolean,
        default: true
    },
    isSinglePharse: {
        type: Boolean,
        default: false
    }
});

const model = defineModel();

const updateEventPhases = (phases) => {
    const now = new Date();

    phases.forEach((phase) => {
        if (phase.startTime && phase.endTime) {
            const startTime = new Date(phase.startTime);
            const endTime = new Date(phase.endTime);

            // 如果未解鎖且當前時間已超過 startTime，則解鎖
            if (phase.isLock && now >= startTime) {
                phase.isLock = false; // 保持解鎖狀態
                model.value = phase.step;
            }
            if (now > endTime) {
                // 如果時間已超過 endTime，設置為過期
                phase.isExpired = true;
            }
        } else {
            phase.isLock = true; // 如果沒有時間，保持鎖定
            phase.isExpired = false; // 不設為過期
        }
    });
};

updateEventPhases(props.pharseList);
onMounted(() => {});
</script>

<template>
    <div
        class="w-full flex items-center flex-col gap-y-4 xl:flex-row xl:gap-y-0 gap-x-4 justify-between"
        :class="$attrs.class"
    >
        <button
            type="button"
            v-for="(phase, index) in pharseList"
            :key="`step__${index}`"
            class="w-[55%] flex items-center justify-center gap-x-2 px-2 py-2 rounded-xl shadow-xl xl:w-1/6"
            :class="{
                'bg-[#9b2c33] text-white':
                    model === phase.step || isSinglePharse,
                'bg-[#d1ab7c] text-white':
                    model !== phase.step && !phase.isLock && !isSinglePharse,
                'bg-[#4e151a] text-[#7F7C7B]': phase.isLock
            }"
            :disabled="phase.isLock"
            @click="model = phase.step"
        >
            <div
                class="font-bold text-lg flex-1 flex flex-col gap-x-2 items-center"
            >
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
