<script setup>
import { ref } from 'vue';
import { searchGame } from '@/api/game/searchGame';
import GameListCapitalTemplate from './templates/GameListCapitalTemplate';
import trashIcon from '@/assets/images/play-now/trash-icon.png';
import searchIcon from '@/assets/images/play-now/search-icon.png';

const searchInput = ref('');
const searchResult = ref([]);

const handleSearch = async () => {
    if (!searchInput.value.trim()) return;

    try {
        const response = await searchGame(searchInput.value);
        // console.log('searchGame API Response:', response);

        if (response.status === 'ok') {
            // 渲染結果
            searchResult.value = response.data.list;
            // console.log('searchResult:', searchResult.value);
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const handleClear = () => {
    searchInput.value = '';
    searchResult.value = [];
};

// 處理按鍵事件
const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
};
</script>

<template>
    <div
        class="max-w-[430px] w-full h-full flex flex-col justify-center items-center"
    >
        <div class="w-full flex justify-center">
            <div class="search-bar w-[80%] h-[64px] -mt-[10px] text-start">
                <div
                    class="input-box flex justify-center items-center p-1 pl-2 gap-1"
                >
                    <img
                        :src="searchIcon"
                        alt="搜尋"
                        class="icon-search w-6 h-6"
                    />
                    <input
                        v-model="searchInput"
                        class="placeholder:text-[#927c66] placeholder:font-bold placeholder:text-[18px]"
                        type="text"
                        placeholder="請輸入遊戲名稱"
                        value=""
                        @keyup="handleKeyUp"
                    />
                    <div class="btn-clear" @click="handleClear">
                        <img :src="trashIcon" alt="清除" class="w-4 h-4" />
                    </div>
                </div>
            </div>
        </div>

        <!-- 搜尋結果 -->
        <div class="w-full pt-[30px]" v-if="searchResult.length">
            <GameListCapitalTemplate :data="searchResult" />
        </div>
    </div>
</template>

<style scoped>
.search-bar {
    background-color: #d07196;
    box-shadow:
        0 4px 16px 0 rgba(69, 34, 1, 0.72),
        -3px -3px 4px 0 #a9677c inset,
        1px 1px 5px 0 #ffd2e4 inset;
    border-radius: 0 0 20px 20px;

    /* -webkit-transform: translate(-50%, 0);
    transform: translate(-50%, 0); */
    padding: 16px 16px;

    .input-box {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        border-radius: 100px;
        background-color: #ffffff;
        position: relative;

        .icon-search {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
        }

        input {
            width: calc(100% - 64px);
            text-align: left;
            padding: 0;
            height: 100%;
            border: none;
            color: #452201;
            text-shadow: 1px 1px 0 #ffffff;
            font-size: 14px;
            font-weight: 800;
        }

        .btn-clear {
            width: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
        }
    }
}
</style>
