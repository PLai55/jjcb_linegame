<script setup>
import { useLocalStorage } from '@/composables/useLocalStorage';
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue';
import RecordItem from './RecordItem.vue';
import constant from '@/utils/constant';

const props = defineProps({
    isEmpty: {
        type: Boolean,
        default: false
    },
    isSearched: {
        type: Boolean,
        default: false
    },
    goBack: {
        type: Function,
        required: true
    },
    isInProviderMenu: {
        type: Boolean,
        default: false
    }
});
const emit = defineEmits(['search']);

const searchInputRef = useTemplateRef('searchInputRef');
const isSearch = defineModel('isSearch');
const gameName = defineModel('gameName');
const gameRecords = ref([]);
const isInputFocus = ref(false);

const handleSearch = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    if (!gameName.value) {
        return;
    }
    if (searchInputRef.value) {
        handleFocus();
    }

    const { data: gameArr } = useLocalStorage('gameRecord', []);

    // 移除相同名稱的紀錄
    const filteredArr = gameArr.value.filter(
        (item) => item.name !== gameName.value
    );
    // 新的搜尋移到最前面
    filteredArr.unshift({ name: gameName.value });
    // 超過最大數量則移除最後一個
    if (filteredArr.length > constant.MaxRecords) {
        filteredArr.length = constant.MaxRecords;
    }

    useLocalStorage.write('gameRecord', filteredArr);
    getRecords();
    emit('search', true);

    if (searchInputRef.value) {
        searchInputRef.value.blur();
    }
};

const handleFocus = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    isSearch.value = true;
    isInputFocus.value = true;
};

const handleBlur = () => {
    isInputFocus.value = false;
};

const getRecords = () => {
    const { data: record } = useLocalStorage('gameRecord', []);

    gameRecords.value =
        record.value.map((item, index) => {
            return {
                ...item,
                index
            };
        }) || [];
};

const clearRecord = () => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    if (!gameRecords.value.length) {
        return;
    }

    useLocalStorage.delete('gameRecord');
    getRecords();
};

onMounted(() => {
    getRecords();
});

watch(
    () => isSearch.value,
    () => {
        emit('search', false);
        gameName.value = '';
    }
);
</script>

<template>
    <div
        class="py-2 h-fit w-full flex items-center sticky top-0 z-20 bg-[#fbfbfb]"
    >
        <img
            v-show="isSearch"
            src="@/assets/images/play-now/arrow-left.png"
            alt="<"
            class="w-8 h-8 cursor-pointer"
            @click="props.goBack()"
        />

        <div
            class="w-full px-4 py-2 rounded-full border flex justify-between"
            :class="[isInputFocus ? 'border-[#8C533A]' : 'border-gray-350']"
        >
            <input
                v-model="gameName"
                ref="searchInputRef"
                type="text"
                placeholder="搜尋遊戲"
                class="w-full focus:outline-none placeholder:text-gray-450 text-gray-850 bg-[#fbfbfb]"
                @focus="handleFocus"
                @blur="handleBlur"
                @keyup.enter="handleSearch"
            />
            <div class="flex items-center gap-x-2">
                <img
                    v-show="gameName.length !== 0"
                    class="w-6 h-6 cursor-pointer"
                    src="@/assets/images/play-now/delete.png"
                    alt="刪除"
                    @click="gameName = ''"
                />
                <img
                    class="w-6 h-6 cursor-pointer"
                    src="@/assets/images/play-now/search.png"
                    alt="搜尋"
                    @mousedown.prevent
                    @click="handleSearch"
                />
            </div>
        </div>
    </div>
    <div v-show="isSearch && gameRecords.length !== 0" class="px-2">
        <span v-if="props.isEmpty && isSearched" class="text-[#666666]">
            搜尋不到相關遊戲
        </span>
        <div class="flex items-center gap-x-1">
            <img
                class="w-5"
                src="@/assets/images/play-now/time.png"
                alt="最近搜尋"
            />
            <span class="text-gray-450">最近搜尋</span>
            <div
                class="flex items-center gap-x-1 ml-auto cursor-pointer"
                @mousedown.prevent
                @click="clearRecord"
            >
                <img
                    class="w-5"
                    src="@/assets/images/play-now/delete_all.png"
                    alt="刪除全部"
                />
                <span class="text-[#A47B6A]">刪除全部</span>
            </div>
        </div>
        <div class="max-h-[84px] overflow-hidden">
            <div class="flex flex-wrap gap-2 py-2">
                <RecordItem
                    v-for="(item, index) in gameRecords"
                    :key="`gameRecordIndex__${index}`"
                    :game-item="item"
                    :records="gameRecords"
                    @refresh="getRecords"
                    @mousedown.prevent
                    @click="gameName = item.name"
                />
            </div>
        </div>
        <hr class="my-2" />
    </div>
</template>
