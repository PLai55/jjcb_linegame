<script setup>
import { computed, defineAsyncComponent, markRaw, ref } from 'vue';

const emit = defineEmits(['openPopup']);

const menuItems = [
    {
        icon: new URL(
            '@/assets/images/play-now/icon_event.webp',
            import.meta.url
        ),
        text: '活動',
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/promotions/Promotions.vue')
            )
        ),
        title: ['活動', '公告'],
        vip: 0
    },
    {
        icon: new URL(
            '@/assets/images/play-now/icon_ranking.webp',
            import.meta.url
        ),
        text: '排行榜',
        content: markRaw(
            defineAsyncComponent(
                () =>
                    import('@/components/play-now/rankingList/RankingList.vue')
            )
        ),
        title: ['大贏家排行榜', '富豪排行榜'], // 03/27 暫時拿掉常勝排行榜
        vip: 0
    }
];
const isShowExtraMenu = ref(false);

const activeIcon = computed(() => {
    return isShowExtraMenu.value
        ? new URL(
              '@/assets/images/play-now/icon_more_active.webp',
              import.meta.url
          )
        : new URL(
              '@/assets/images/play-now/icon_more_normal.webp',
              import.meta.url
          );
});

function open(item) {
    emit('openPopup', item);
    isShowExtraMenu.value = false;
}
</script>
<template>
    <div @click="isShowExtraMenu = !isShowExtraMenu" class="relative">
        <img :src="activeIcon" alt="" class="w-6 h-6" />
        <span class="text text-xs mt-1">更多</span>
    </div>
    <ul
        v-show="isShowExtraMenu"
        class="extra-menu absolute z-10 -translate-y-24 translate-x-8 rounded-xl bg-white p-2 min-w-32"
    >
        <li
            v-for="(item, index) in menuItems"
            :key="`footerExtraItem__${index}`"
            class="flex items-center gap-x-2 py-1"
            @click="open(item)"
        >
            <img :src="item.icon" alt="" class="w-8 h-8" />
            {{ item.text }}
        </li>
    </ul>
</template>

<style scoped lang="scss">
/** 獨立樣式，只在這組件使用，不另外寫在TailwindCSS utilities */
.extra-menu {
    background:
        linear-gradient(white, white) padding-box,
        linear-gradient(
                180deg,
                rgba(234, 120, 31, 1) 0%,
                rgba(188, 41, 40, 1) 99%
            )
            border-box;
    border: 2px solid transparent;
    color: #665238;
}

.extra-menu::before {
    content: '';
    position: absolute;
    bottom: -12px;
    left: 25%;
    transform: translateX(-50%);
    border-left: 12px solid transparent;
    border-right: 12px solid transparent;
    border-top: 12px solid rgba(188, 41, 40, 1);
    z-index: 1;
}

.extra-menu::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 25%;
    transform: translateX(-50%);
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    border-top: 10px solid white;
    z-index: 1;
}
</style>
