<script setup>
// 遊戲列表的版型，首三圖水平橫圖(Horizontal)，其餘小
import { ref, shallowRef, computed, defineAsyncComponent } from 'vue';
import GameCard from '@/components/data-display/GameCard';
import { fetchGameData } from '@/api/game/fetchGameData';
import { useAuthStore } from '@/stores/useAuthStore';
import { openSystemAlert } from '@/vue-hooks/useSystemAlert';
import { isSoundsOpen, gameStartSound } from '@/utils/soundsManager';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const props = defineProps({
    data: {
        type: Array,
        required: true
    }
});

const hasData = computed(() => props.data.length > 0);
const hasSufficientData = computed(() => {
    return props.data.length > 0;
});
const hasMore = computed(() => props.data.length > 3);

const startGame = async (gameID) => {
    const authStore = useAuthStore();
    const token = authStore.token;

    try {
        const response = await fetchGameData(gameID, token);
        // console.log('startGameByGameID API response: ', response);

        // 開啟遊戲
        if (response.status === 'ok' && response.data.url) {
            console.log('game url 不為空，開啟遊戲');

            // 進入遊戲的提示音效
            if (isSoundsOpen.value) {
                gameStartSound.currentTime = 0;
                gameStartSound.play();
            }

            // 設定新視窗參數
            const windowWidth = 430;
            const windowHeight = 900;
            const left = (screen.width - windowWidth) / 2;
            const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;

            // 用新視窗開啟遊戲
            window.open(response.data.url, '_blank', options);
        }

        // 彈出系統提示
        if (response.data.statusCode === -1) {
            // console.log('『系統錯誤，請聯繫客服人員』');
            openSystemAlert();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
        openSystemAlert();
    }
};
</script>

<template>
    <div class="w-full h-full">
        <!-- Section Horizontal:  3 水平橫圖 -->
        <div
            v-if="hasData"
            class="w-full h-full text-[#fafafa] flex justify-center items-center flex-col"
        >
            <div
                v-if="hasSufficientData"
                class="w-full h-[172px] mt-[12px] bg-[#f0eada] rounded-[42px]"
                v-for="(item, index) in props.data.slice(0, 3)"
                :key="item"
            >
                <button @click="startGame(item.gameUrl)">
                    <GameCard
                        :horizontal="true"
                        :imgUrl="`${apiBaseUrl}/file/${item.imageH5}`"
                        :cardRadius="42"
                        favoriteBtnSize="big"
                        :id="item.id"
                        :isFavorite="item.isFavorite"
                    />
                </button>
            </div>
        </div>
        <!-- Section List: 扣除前三個 items 的遊戲列表 -->
        <div
            v-if="hasMore"
            class="h-full flex justify-center items-center flex-row flex-wrap mt-[12px]"
        >
            <div
                class="w-[106px] h-[106px] mt-[4px] bg-[#f0eada] rounded-[42px]"
                v-for="(item, index) in data.slice(3)"
                :class="{ 'ml-[20px]': index % 3 !== 0 }"
                :key="item"
            >
                <button @click="startGame(item.gameUrl)">
                    <GameCard
                        :imgUrl="`${apiBaseUrl}/file/${item.imageH5}`"
                        :cardRadius="42"
                        :id="item.id"
                        :isFavorite="item.isFavorite"
                    />
                </button>
            </div>
        </div>
    </div>
</template>
