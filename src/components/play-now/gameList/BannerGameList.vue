<script setup>
import { isSoundsOpen, normalBtnSound } from '@/utils/soundsManager';
import { computed, ref, useTemplateRef } from 'vue';
import { useGameManagement } from '@/composables/useGameManagement';
import Maintain from './Maintain.vue';
import constant from '@/utils/constant';

const props = defineProps({
    menu: {
        type: Object,
        required: true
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

const handleSelect = async (p, index) => {
    if (isSoundsOpen.value) {
        normalBtnSound.currentTime = 0;
        normalBtnSound.play();
    }
    if (BannerGameTitle === '真人') {
        p.id = props.menu.list[index].game_id;
        p.screen = 1;
        // 判斷真人banner遊戲是否為維修中
        p.game_state === constant.GameState.Disabled
            ? await goToGame(p, p.game_state)
            : await goToGame(p);
    } else {
        emit('select', p);
    }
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
            v-for="(child, index) in visibleList"
            :key="`menuIndex__${index}`"
            class="my-4 bg-gray-100 shadow-md rounded-2xl border border-transparent flex justify-center items-center cursor-pointer relative"
            @click="handleSelect(child, index)"
        >
            <Maintain
                v-if="child.game_state === constant.GameState.Disabled"
                :is-banner-game="true"
                :is-real-game-type="menu.title === '真人'"
            />
            <div class="flex flex-col items-center">
                <img class="max-w-32" :src="child.logo_pic" alt="" />
                <span class="text-gray-850 tracking-wider">
                    {{ child.provider_shown_name }}
                </span>
            </div>
            <img :src="child.doll_pic" class="max-w-32" alt="" />
        </div>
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
