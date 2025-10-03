<script setup>
import { ChevronDown, ChevronUp } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import {
    closeSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const props = defineProps({
    dropdownList: {
        type: Array,
        required: true
    },
    unselectedText: {
        type: String,
        default: '請選擇'
    },
    bgColor: String
});

const model = defineModel();

const isShowMenu = ref(false);
const dropdownEl = useTemplateRef('dropdownEl');

function updateModel(value) {
    setSound(normalBtnSound, isSoundsOpen);
    model.value = value;
    isShowMenu.value = false;
}

function handleClickOutside(event) {
    if (!isShowMenu.value) return;
    setSound(closeSound, isSoundsOpen);
    if (dropdownEl.value && !dropdownEl.value.contains(event.target)) {
        isShowMenu.value = false;
    }
}

const bgColor = computed(() => {
    return props.bgColor
        ? { backgroundColor: props.bgColor }
        : { backgroundColor: 'chocolateWine' };
});

const handleDropDownCliclk = () => {
    setSound(normalBtnSound, isSoundsOpen);
    isShowMenu.value = !isShowMenu.value;
};

onMounted(() => {
    window.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    window.removeEventListener('click', handleClickOutside);
});
</script>
<template>
    <div
        ref="dropdownEl"
        class="relative p-2 rounded-md flex items-center cursor-pointer bg-[#9A5D2A]"
        :style="bgColor"
        @click.stop="handleDropDownCliclk"
    >
        <span class="text-white flex-1">
            {{ !model ? props.unselectedText : model.label }}
        </span>
        <ChevronDown v-show="!isShowMenu" class="w-6 h-6 text-white" />
        <ChevronUp v-show="isShowMenu" class="w-6 h-6 text-white" />

        <div>
            <ul
                v-show="isShowMenu"
                class="absolute z-20 left-1/2 top-full -translate-x-1/2 flex flex-col w-full rounded-[8px] overflow-hidden bg-[#A07A6A]"
            >
                <li
                    v-for="(dropdownItem, index) in props.dropdownList"
                    :key="`dropdownItem__${index}`"
                    class="text-white w-full cursor-pointer py-2 border-b hover:text-white hover:bg-[#E36D3A]"
                    @click.stop="updateModel(dropdownItem)"
                >
                    {{ dropdownItem.label }}
                </li>
            </ul>
        </div>
    </div>
</template>
