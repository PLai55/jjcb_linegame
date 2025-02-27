<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { computed, ref } from 'vue';

const props = defineProps({
    totalLength: Number,
    pageSize: Number
});

const currentPage = defineModel();

const pages = computed(() => {
    const totalPage = Math.ceil(props.totalLength / props.pageSize);
    return Array.from({ length: totalPage }, (_, index) => index + 1);
});
</script>
<template>
    <div class="flex justify-center items-center gap-x-4">
        <button
            type="button"
            class="border border-gray-800 disabled:border-gray-500 disabled:bg-transparent disabled:text-gray-500"
            :disabled="currentPage === 1"
            @click="currentPage = currentPage - 1"
        >
            <ChevronLeft :size="24" />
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
                        'border-white text-white': currentPage === page,
                        'border-gray-800': currentPage !== page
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
            class="border border-gray-800 disabled:border-gray-500 disabled:bg-transparent disabled:text-gray-500"
            :disabled="currentPage === pages.length"
            @click="currentPage = currentPage + 1"
        >
            <ChevronRight :size="24" />
        </button>
    </div>
</template>
