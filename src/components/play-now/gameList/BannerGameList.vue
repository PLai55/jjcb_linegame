<script setup>
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { computed, ref, useTemplateRef } from 'vue';
import { useGameManagement } from '@/composables/useGameManagement';

const props = defineProps({
    menu: {
        type: Object,
        required: true
    },
    realGame: {
        type: Object
    }
});

const { goToGame } = useGameManagement();

const emit = defineEmits(['select', 'selectAll']);
const BannerGameTitle = props.menu.title;

const menuRef = useTemplateRef('menuRef');
defineExpose({ menuRef });

const showCount = ref(5);

const isMoreButtonShow = computed(
    () => props.menu.list.length > showCount.value
);

const visibleList = computed(() => props.menu.list.slice(0, showCount.value));
const realGameList = props.realGame;

const showMore = () => {
    showCount.value = Math.min(showCount.value + 15, props.menu.list.length);
};

const selectAll = (m) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    emit('selectAll', m);
};

const handleSelect = (p) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    emit('select', p);
};

const gameClick = async (game) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    await goToGame(game);
};
</script>
<template>
    <div ref="menuRef" class="menu-item">
        <div class="w-full flex items-center gap-x-2">
            <img class="max-w-10" :src="menu.pic" alt="" />
            <span class="text-gray-850">{{ menu.title }}遊戲</span>
            <span
                class="text-[#666666] ml-auto cursor-pointer"
                @click="selectAll(menu)"
            >
                全部
            </span>
        </div>
        <div
            v-if="BannerGameTitle !== '真人'"
            v-for="(child, index) in visibleList"
            :key="`menuIndex__${index}`"
            class="my-4 bg-gray-100 shadow-md rounded-2xl border border-transparent flex justify-center items-center cursor-pointer"
            @click="handleSelect(child)"
        >
            <div class="flex flex-col items-center">
                <img class="max-w-32" :src="child.logo_pic" alt="" />
                <span class="text-gray-850 tracking-wider">
                    {{ child.provider_shown_name }}
                </span>
            </div>
            <img :src="child.doll_pic" class="max-w-32" alt="" />
        </div>
    </div>
    <!-- 真人分類下直接進入遊戲 -->
    <div
        v-if="BannerGameTitle === '真人'"
        v-for="(child, index) in visibleList"
        :key="`menuIndex__${index}`"
        class="my-4 bg-gray-100 shadow-md rounded-2xl border border-transparent flex justify-center items-center cursor-pointer"
        @click="gameClick(realGameList[index])"
    >
        <div class="flex flex-col items-center">
            <img class="max-w-32" :src="child.logo_pic" alt="" />
            <span class="text-gray-850 tracking-wider">
                {{ child.provider_shown_name }}
            </span>
        </div>
        <img :src="child.doll_pic" class="max-w-32" alt="" />
    </div>
    <div
        v-if="isMoreButtonShow"
        class="flex justify-center items-center gap-x-4"
    >
        <p>{{ showCount }}/ {{ props.menu.list.length }}</p>
        <img
            src="@/assets/images/play-now/show-more.png"
            alt=""
            class="cursor-pointer"
            @click="showMore"
        />
    </div>
    <hr class="my-2" />
</template>
