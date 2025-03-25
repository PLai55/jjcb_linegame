<script setup>
import { LayoutGrid } from 'lucide-vue-next';
import { defineAsyncComponent, ref } from 'vue';

const emit = defineEmits(['openPopup']);

const menuItems = [
    {
        icon: 'activities',
        text: '活動',
        content: defineAsyncComponent(
            () => import('@/components/play-now/promotions/Promotions.vue')
        ),
        title: ['活動', '公告'],
        vip: 0
    },
    {
        icon: 'activities',
        text: '排行榜',
        content: defineAsyncComponent(
            () => import('@/components/play-now/rankingList/RankingList.vue')
        ),
        title: ['常勝排行榜', '大贏家排行榜', '富豪排行榜'],
        vip: 0
    }
];
const isShowExtraMenu = ref(false);
</script>
<template>
    <div @click="isShowExtraMenu = !isShowExtraMenu" class="relative">
        <LayoutGrid :size="25" />
        <div class="text text-xs">更多</div>
    </div>
    <ul
        v-show="isShowExtraMenu"
        class="absolute -translate-y-20 border-4 border-purple-400 rounded-xl bg-white"
    >
        <li
            v-for="(item, index) in menuItems"
            :key="`footerExtraItem__${index}`"
            @click="emit('openPopup', item)"
        >
            {{ item.text }}
        </li>
    </ul>
</template>

<style scoped></style>
