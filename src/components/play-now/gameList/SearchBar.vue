<script setup>
import { useLocalStorage } from '@/composables/useLocalStorage';
import {
    isSoundsOpen,
    menuBtnSound,
    normalBtnSound
} from '@/utils/soundsManager';
import { onMounted, ref, useTemplateRef } from 'vue';
import RecordItem from './RecordItem.vue';

const searchInputRef = useTemplateRef('searchInputRef');
const gameName = ref('');
const gameRecords = ref([]);
const isInputFocus = ref(false);

const handleSearch = () => {
    if (!gameName.value) {
        return;
    }
    if (searchInputRef.value) {
        searchInputRef.value.focus();
        isInputFocus.value = true;
    }

    const { data: gameArr } = useLocalStorage('gameRecord', []);
    gameArr.value.push({ name: gameName.value });

    // 搜尋
    useLocalStorage.write('gameRecord', gameArr.value);
    getRecords();
    isHistoryShow.value = true;
};

const handleFocus = () => {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }
    isInputFocus.value = true;
};

const handleBlur = () => {
    isInputFocus.value = false; // 樣式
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
    if (!gameRecords.value.length) {
        return;
    }

    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    useLocalStorage.delete('gameRecord');
    getRecords();
};

onMounted(() => {
    getRecords();
});
</script>

<template>
    <div class="py-2">
        <div
            class="w-full px-4 py-2 rounded-full border flex justify-between"
            :class="[isInputFocus ? 'border-[#8C533A]' : 'border-gray-350']"
        >
            <input
                v-model="gameName"
                ref="searchInputRef"
                type="text"
                placeholder="搜尋遊戲"
                class="w-full focus:outline-none placeholder:text-gray-450 text-gray-850"
                @focus="handleFocus"
                @blur="handleBlur"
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
        <div v-show="isInputFocus && gameRecords.length !== 0" class="p-2">
            <div class="flex items-center gap-x-1 mb-2">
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
            <div class="flex flex-wrap gap-2">
                <RecordItem
                    v-for="(item, index) in gameRecords"
                    :key="`gameRecordIndex__${index}`"
                    :game-item="item"
                    :records="gameRecords"
                    @refresh="getRecords"
                />
            </div>
            <hr class="my-2" />
        </div>
    </div>
</template>
