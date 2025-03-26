<script setup>
import { ChevronDown, ChevronUp } from 'lucide-vue-next';
import { ref } from 'vue';

const props = defineProps({
    dropdownList: {
        type: Array,
        required: true
    },
    unselectedText: {
        type: String,
        default: '請選擇'
    }
});

const model = defineModel();

const isShowMenu = ref(false);
</script>
<template>
    <div
        class="relative p-2 rounded-md flex items-center cursor-pointer bg-chocolateWine outline outline-1 outline-rosewood"
        @click.stop="isShowMenu = !isShowMenu"
    >
        <span class="text-gray-300 flex-1">
            {{ !model ? props.unselectedText : model.label }}
        </span>
        <ChevronDown v-show="!isShowMenu" class="w-6 h-6 text-white" />
        <ChevronUp v-show="isShowMenu" class="w-6 h-6 text-white" />

        <div>
            <ul
                v-show="isShowMenu"
                class="absolute left-1/2 top-full -translate-x-1/2 flex flex-col w-full rounded-md overflow-hidden outline-1 outline-rosewood"
                style="outline: 1px solid #80496a"
            >
                <li
                    v-for="(dropdownItem, index) in props.dropdownList"
                    :key="`dropdownItem__${index}`"
                    class="bg-gray-300 text-coffee w-full cursor-pointer py-2 border-b border-b-gray-500 hover:bg-coffee hover:text-white"
                    @click.stop="model = dropdownItem"
                >
                    {{ dropdownItem.label }}
                </li>
            </ul>
        </div>
    </div>
</template>
