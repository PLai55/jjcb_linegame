<script setup>
import constant from '@/utils/constant';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { computed } from 'vue';

const props = defineProps({
    isInProvideMenu: {
        type: Boolean,
        default: false
    },
    scrollToTop: {
        type: Function,
        required: true
    },
    activeGameType: {
        type: Number,
        default: 0
    }
});

const firstEl = computed(() => {
    return props.activeGameType === constant.GameType.Experience
        ? {
              text: '體驗',
              type: constant.GameListTopTab.Experience
          }
        : {
              text: '熱門',
              type: constant.GameListTopTab.Hot
          };
});

const allTabs = computed(() => [
    {
        text: '全部',
        type: constant.GameListTopTab.All
    },
    firstEl.value,
    {
        text: '最近',
        type: constant.GameListTopTab.Recent
    },
    {
        text: '收藏',
        type: constant.GameListTopTab.Collect
    }
]);

const tabs = computed(() =>
    props.isInProvideMenu
        ? allTabs.value
        : allTabs.value.filter((t) => t.type !== constant.GameListTopTab.All)
);

const model = defineModel();

const changeTab = (type) => {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }
    model.value = type;
    props.scrollToTop();
};
</script>
<template>
    <ul
        class="flex justify-around items-center border-b bg-[#fbfbfb]"
        :class="[props.isInProvideMenu ? 'sticky top-14 z-10' : '']"
    >
        <li
            v-for="(item, index) in tabs"
            :key="`gameTabIndex__${index}`"
            class="py-2 px-4 cursor-pointer border-b-4"
            :class="[
                model === item.type
                    ? 'text-[#CA3045]  border-b-[#CA3045]'
                    : 'text-gray-500  border-b-transparent'
            ]"
            @click="changeTab(item.type)"
        >
            {{ item.text }}
        </li>
    </ul>
</template>
<style scoped></style>
