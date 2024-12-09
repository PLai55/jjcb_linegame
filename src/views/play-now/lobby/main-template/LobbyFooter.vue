<script setup>
import { ref, shallowRef, defineAsyncComponent, onMounted } from 'vue';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { Gift, Trophy, Mail, User } from 'lucide-vue-next';
import ingot from '@/assets/images/play-now/ingot.png';
import PopupBox from '@/components/feedback/PopupBox';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('banner', emit);

const menuItems = shallowRef([
    {
        icon: Gift,
        text: '活動',
        content: defineAsyncComponent(
            () => import('../nav-views/Promotions.vue')
        ),
        title: ['活動', '公告']
    },
    {
        icon: Trophy,
        text: '排行榜',
        content: defineAsyncComponent(() => import('../nav-views/Ranking.vue')),
        title: '富豪榜'
    },
    {
        icon: 'ingot',
        text: '遊戲明細',
        content: defineAsyncComponent(() => import('../nav-views/Mine.vue')),
        title: ['個人中心', '限紅退水', '遊戲明細'],
        defaultActiveIndex: 2
    },
    // {
    //     icon: Mail,
    //     text: '郵件',
    //     content: defineAsyncComponent(() => import('../nav-views/MailBox.vue')),
    //     title: '郵件'
    // },
    {
        icon: Mail,
        text: '聊天',
        content: defineAsyncComponent(() => import('../nav-views/Chat.vue')),
        title: '聊天'
    },
    {
        icon: User,
        text: '我的',
        content: defineAsyncComponent(() => import('../nav-views/Mine.vue')),
        title: ['個人中心', '限紅退水', '遊戲明細'],
        defaultActiveIndex: 0
    }
]);

const currentTitle = ref(null);
const currentContent = shallowRef(null);
const showPopup = ref(false);
const activeIndex = ref(0);

function updateTitle(newTitle) {
    currentTitle.value = newTitle;
}

function openPopup(item) {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }

    currentTitle.value = item.title;
    currentContent.value = item.content;

    if (Array.isArray(item.title) && item.defaultActiveIndex !== undefined) {
        activeIndex.value = item.defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showPopup.value = true;
}

onMounted(async () => {
    emit('componentLoaded');
});
</script>

<template>
    <footer class="max-w-[430px] w-full fixed bottom-0 z-50 p-0 translate-z-0">
        <img
            src="@/assets/images/play-now/footer-bg-left.png"
            alt=""
            class="h-auto w-[20%] absolute bottom-0 left-0 z-40"
        />
        <img
            src="@/assets/images/play-now/footer-bg-right.png"
            alt=""
            class="absolute w-[18%] h-auto bottom-[-4px] right-0 z-40"
        />
        <img
            src="@/assets/images/play-now/footer-bg-center.png"
            alt=""
            class="w-full h-full absolute bottom-[-16px] left-0 z-40"
        />

        <div
            class="footer-menu w-full h-[92px] mt-[4px] flex justify-center items-center flex-row relative bg-top-center"
        >
            <div
                v-for="item in menuItems"
                :key="item.text"
                @click="openPopup(item)"
                class="h-[48px] flex justify-start items-center flex-col mt-[8px] text-center hover:cursor-pointer z-50"
            >
                <component
                    :is="item.icon"
                    v-if="item.icon !== 'ingot'"
                    class="w-[20px] h-[20px] text-[#ffffff]"
                />
                <img
                    v-else
                    :src="ingot"
                    alt=""
                    class="top-0 mt-[-32px] mb-[2px]"
                />
                <div
                    class="text relative text-[#452201] text-[12px] mt-[4px] font-extrabold font-stretch-90"
                >
                    {{ item.text }}
                </div>
            </div>
        </div>
    </footer>

    <PopupBox
        :isOpen="showPopup"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        :activeTab="activeIndex"
        @close="showPopup = false"
        :updateTitle="updateTitle"
    />
</template>

<style scoped>
.footer-menu {
    background-image: url('@/assets/images/play-now/footer.png');
    background-size: 100% 100%;

    div {
        flex: 1 1;

        .text {
            text-shadow: 1px 1px 0 #fff8e4;
        }
    }
}
</style>
