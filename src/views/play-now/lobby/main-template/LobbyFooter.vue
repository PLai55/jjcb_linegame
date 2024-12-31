<script setup>
import {
    ref,
    shallowRef,
    defineAsyncComponent,
    onMounted,
    hydrateOnVisible
} from 'vue';
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';
import { Apple, Gift, Store, Mail, User } from 'lucide-vue-next';
import PopupBox from '@/components/feedback/PopupBox';
import FooterIcon from '../components/footer/FooterIcon';
import { useLoading } from '@/vue-hooks/useLoading';
import PopupBoxMidair from '@/components/feedback/PopupBoxMidair.vue';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('banner', emit);

const menuItems = shallowRef([
    {
        icon: 'activities',
        text: '活動',
        content: defineAsyncComponent(
            () => import('../nav-views/Promotions.vue')
        ),
        title: ['活動', '公告']
    },
    {
        icon: 'gift',
        text: '贈禮',
        content: defineAsyncComponent(() => import('../nav-views/Gift.vue')),
        title: ['贈禮', '贈禮中心', '收禮中心'],
        titleText: '贈禮'
    },
    {
        icon: 'shop',
        text: '商城',
        content: defineAsyncComponent(() => import('../nav-views/Charge.vue')),
        title: '商城'
    },
    {
        icon: 'mail',
        text: '郵件', // 此頁功能為聊天室，但客戶設計稿標題寫的是郵件
        content: defineAsyncComponent(() => import('../nav-views/Chat.vue')),
        title: '郵件'
    },
    {
        icon: 'profile',
        text: '我的',
        content: defineAsyncComponent(() => import('../nav-views/Mine.vue')),
        title: ['個人中心', '遊戲紀錄'],
        defaultActiveIndex: 0
    }
]);

const currentTitleText = ref(null);
const currentTitle = ref(null);
const currentContent = shallowRef(null);
const showPopup = ref(false);
const setReturnable = ref(false);
const activeIndex = ref(0);

const showPopupMidair = ref(false);
const midairCurrentTitle = ref(null);
const midairCurrentContent = shallowRef(null);
const midairCurrentProps = ref(null);

function updateTitle(newTitle) {
    currentTitle.value = newTitle;
}

function setReturnableStatus(bool) {
    setReturnable.value = bool;
}

function openPopup(item) {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }

    currentTitleText.value = item.titleText;
    currentTitle.value = item.title;
    currentContent.value = item.content;

    if (Array.isArray(item.title) && item.defaultActiveIndex !== undefined) {
        activeIndex.value = item.defaultActiveIndex;
    } else {
        activeIndex.value = 0;
    }

    showPopup.value = true;
}

function openPopupMidair(title, content, props) {
    midairCurrentTitle.value = title;
    midairCurrentContent.value = content;
    midairCurrentProps.value = props;
    showPopupMidair.value = true;
}

onMounted(async () => {
    emit('componentLoaded');
});
</script>

<template>
    <footer class="max-w-[430px] w-full fixed bottom-0 z-50 p-0 translate-z-0">
        <div
            class="footer-menu w-full h-[70px] flex justify-center items-center flex-row relative bg-top-center"
        >
            <div
                v-for="item in menuItems"
                :key="item.text"
                @click="openPopup(item)"
                class="h-[full] flex justify-start items-center flex-col text-center hover:cursor-pointer z-50 gap-1"
            >
                <component
                    :is="FooterIcon"
                    :target="item.icon.toLowerCase()"
                    v-if="item.icon !== 'shop'"
                    class="h-[25px]"
                />
                <component
                    v-else
                    :is="FooterIcon"
                    :active="true"
                    :target="item.icon.toLowerCase()"
                    class="h-[55px] mt-[-29px]"
                />
                <div
                    class="text relative font-bold text-[#a5937e] text-[12px] font-stretch-90"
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
        :title="currentTitleText"
        :returnable="setReturnable"
        :activeTab="activeIndex"
        @close="showPopup = false"
        :updateTitle="updateTitle"
        :openPopup="openPopup"
        @openPopupMidair="openPopupMidair"
        :setReturnable="setReturnableStatus"
    />

    <PopupBoxMidair
        :isOpen="showPopupMidair"
        :titleComponent="midairCurrentTitle"
        :contentComponent="midairCurrentContent"
        :contentProps="midairCurrentProps"
        @openPopupMidair="openPopupMidair"
        @close="showPopupMidair = false"
    />
</template>

<style scoped>
.footer-menu {
    background-image: linear-gradient(
        180deg,
        rgba(151, 12, 12, 1) 0%,
        rgba(69, 21, 21, 1) 100%
    );
    background-size: 100% 100%;

    border-bottom-width: 1px;
    border-color: #70412d;

    div {
        flex: 1 1;
    }
}
</style>
