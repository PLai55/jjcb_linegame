<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { computed, ref } from 'vue';

const props = defineProps({
    totalLength: Number,
    pageSize: Number
});

const currentPage = defineModel();
const totalPage = Math.ceil(props.totalLength / props.pageSize);
const allPage = Array.from({ length: totalPage }, (_, index) => index + 1);

const slicePage = (currentPage) => {
    let start;
    let end;
    if (currentPage === 1) {
        start = 0;
        end = currentPage + 2;
    } else if (currentPage === totalPage) {
        start = currentPage - 3;
        end = currentPage + 1;
    } else {
        start = currentPage - 2;
        end = currentPage + 1;
    }
    return allPage.length <= 3 ? allPage : allPage.slice(start, end);
};

const pages = computed(() => {
    return slicePage(currentPage.value);
});
</script>
<template>
    <div class="flex justify-center items-center gap-x-4">
        <button
            type="button"
            class="border border-[#B48069] disabled:border-gray-500 disabled:bg-transparent disabled:text-gray-500 cursor-pointer"
            :disabled="currentPage === 1"
            @click="currentPage = currentPage - 1"
        >
            <span v-if="currentPage === 1">
                <ChevronLeft :size="24" :color="'#999999'" />
            </span>
            <span v-else>
                <ChevronLeft :size="24" :color="'#B48069'" />
            </span>
        </button>
        <ul class="flex gap-x-4">
            <li
                v-for="(page, index) in pages"
                :key="`pageIndex__${index}`"
                class="flex"
            >
                <button
                    type="button"
                    class="border flex items-center justify-center font-bold px-2"
                    :class="{
                        'border-[#7D523D] text-white bg-[#C88B65]':
                            currentPage === page,
                        'border-[#7D523D] text-[#7D523D]': currentPage !== page
                    }"
                    :disabled="currentPage === page"
                    @click="currentPage = page"
                >
                    {{ page }}
                </button>
            </li>
        </ul>
        <button
            type="button"
            class="border border-[#B48069] disabled:bg-transparent disabled:text-gray-500 cursor-pointer"
            :class="{ 'border-gray-800': currentPage === totalPage }"
            :disabled="currentPage === totalPage"
            @click="currentPage = currentPage + 1"
        >
            <span v-if="currentPage === totalPage">
                <ChevronRight :size="24" :color="'#999999'" />
            </span>
            <span v-else>
                <ChevronRight :size="24" :color="'#B48069'" />
            </span>
        </button>
    </div>
</template>
