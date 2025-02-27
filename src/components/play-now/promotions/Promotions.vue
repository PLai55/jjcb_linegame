<script setup>
import { ref, watch, defineAsyncComponent } from 'vue';

const promotionsList = [
    {
        image: new URL(
            '@/assets/images/play-now/banner/banner_1.png',
            import.meta.url
        ),
        link: `${import.meta.env.VITE_OFFICIAL_URL}/event/BirkinChallenge`
    },
    {
        image: new URL(
            '@/assets/images/play-now/banner/banner_2.png',
            import.meta.url
        ),
        link: `${import.meta.env.VITE_OFFICIAL_URL}/event/WeeklyLottery`
    },
    {
        image: new URL(
            '@/assets/images/play-now/banner/banner_3.jpg',
            import.meta.url
        ),
        link: `${import.meta.env.VITE_OFFICIAL_URL}/event/InviteReward`
    },
    {
        image: new URL(
            '@/assets/images/play-now/banner/banner_4.jpg',
            import.meta.url
        ),
        link: 'https://www.facebook.com/photo?fbid=122211593600185873&set=pb.61555576194905.-2207520000'
    },
    {
        image: new URL(
            '@/assets/images/play-now/banner/banner_5.jpg',
            import.meta.url
        ),
        link: 'https://www.instagram.com/p/DGjxhLPS38R/'
    }
];

const announcements = ref([
    {
        title: '例行維護時間公告',
        context:
            '金金財寶娛樂城例行維護時間： <br> 每週二：09:00 ~ 11:00 (UTC+8) <br>如有異動都會在官方LINE@ 中公佈最新消息唷！ <br>遊戲中有任何問題或是建議，請聯繫金金財寶娛樂城LINE官方：@9453VIP<br>金金財寶娛樂城，為您打造最頂級的極致娛樂體驗！'
    }
]);

const emit = defineEmits(['openPopupMidair']);

const props = defineProps({
    activeTabProp: Number,
    openPopupMidair: Function
});

const activeTab = ref(props.activeTabProp);

watch(
    () => props.activeTabProp,
    (newVal) => {
        activeTab.value = newVal;
    }
);

const selectedMenu = ref(0);
const selectMenu = (index) => {
    selectedMenu.value = index;
};

const handleClick = (item) => {
    if (item.link) {
        window.open(item.link, '_blank');
    } else {
        openDetail(item);
    }
};

const openDetail = (props) => {
    emit(
        'openPopupMidair',
        null,
        defineAsyncComponent(() => import('./PromotionsDetail.vue')),
        props
    );
};
</script>

<template>
    <!-- 活動 -->
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div v-if="activeTab === 0" class="promotions content">
            <ul class="promotions-list h-80dvh overflow-y-auto">
                <li
                    class="card"
                    v-for="(item, index) in promotionsList"
                    :key="`promotionIndex__${index}`"
                >
                    <div @click="handleClick(item)">
                        <img
                            :src="item.image"
                            :alt="item.name"
                            @error="$event.target.style.display = 'none'"
                        />
                        <a
                            v-if="item.link"
                            :href="item.link"
                            target="_blank"
                            class="hidden"
                        />
                        <button v-else>
                            <div class="img-wrapper">
                                <div class="mask"></div>
                            </div>
                        </button>
                    </div>
                </li>
            </ul>
        </div>

        <!-- 公告 -->
        <div
            v-if="activeTab === 1"
            class="flex flex-row items-start justify-between bulletin content"
        >
            <div class="menu-left">
                <div
                    v-for="(item, index) in announcements"
                    :key="index"
                    :class="{ active: index === selectedMenu }"
                    @click="selectMenu(index)"
                >
                    <div
                        class="text"
                        :class="{
                            ' text-yellow-400 font-semibold text-shadow-md':
                                index === selectedMenu
                        }"
                    >
                        {{ item.title }}
                    </div>
                </div>
            </div>
            <div
                class="flex-1 text-white text-left px-2 overflow-y-auto h-full"
                v-if="announcements.length && announcements[selectedMenu]"
            >
                <div
                    class="text"
                    v-html="announcements[selectedMenu]?.context"
                ></div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    height: 100%;
    padding-left: 16px;
    padding-right: 16px;

    .promotions-list {
        width: 100%;

        .card {
            background-color: rgba(0, 27, 59, 0.3);
            height: 164px;
            display: flex;
            align-items: center;
            justify-content: center;

            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 16px;
            position: relative;

            .promotion-text {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                display: flex;
                flex-direction: column;
                padding-left: 7px;
                z-index: 1;

                .title {
                    color: #ffffff;
                    font-size: 18px;
                    font-weight: 800;
                    text-shadow: none;
                    text-align: left;
                    line-height: 1;
                    margin: 0;
                    bottom: 0;
                    left: 0;
                }

                .time {
                    font-size: 12px;
                    line-height: 1;
                    font-weight: 400;
                    color: #f4b63f;
                    text-align: left;
                    bottom: 0;
                    left: 0;
                }
            }

            .img-wrapper {
                width: 100%;
                height: auto;
                max-width: 468px;
                max-height: 234px;
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
                position: relative;

                .mask {
                    content: '';
                    width: 100%;
                    height: 100%;
                    background-image: linear-gradient(
                        rgba(0, 0, 0, 0) 70%,
                        #000000 100%
                    );
                    background-size: 100% 100%;
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    z-index: 0;
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }
        }
    }

    .bulletin {
        .menu-left {
            width: 35%;
            height: 100%;
            padding: 8px 8px 48px 8px;
            font-size: 12px;
            color: #ffffff;
            line-height: 18px;
            overflow-y: auto;

            div {
                padding: 8px;
                min-height: 48px;
                display: flex;
                justify-content: flex-start;
                align-items: center;
                flex-direction: row;
            }

            .active {
                color: #ffffff;
                font-weight: 800;
                font-stretch: 90%;
                border-radius: 8px;
                -webkit-backdrop-filter: blur(2px);
                backdrop-filter: blur(2px);
                box-shadow:
                    inset 0px 0px 8px 0 rgb(255, 209, 209),
                    inset 0px 0px 5px 0 rgb(255, 255, 255);
            }
        }

        .content-right {
            padding: 16px 16px 48px 16px;
            overflow-y: auto;
            text-align: left;

            .text {
                color: #ffffff;
            }
        }
    }

    :deep(h5) {
        font-size: 16px !important;
        font-weight: normal;
        margin-top: 0px;
        margin-bottom: 0px;
        text-shadow: none;
    }

    :deep(p) {
        font-size: 13px;
        margin-bottom: 4px;
        min-height: 4px;
        word-break: break-word;
        text-shadow: none;
    }
}
/* 滾動條 */
::-webkit-scrollbar {
    width: 5px;
    height: 5px;
}

::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 10px;
}

::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.5);
    border-radius: 5px;
}

::-webkit-scrollbar-track:hover {
    background: rgba(0, 0, 0, 0.2);
}
</style>
