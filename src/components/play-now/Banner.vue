<script setup>
import { onMounted } from 'vue';
import { Volume2 } from 'lucide-vue-next';
import { Carousel, Navigation, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';

const emit = defineEmits(['componentLoaded']);

const banners = [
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

const announcements = [
    '金金財寶娛樂城例行性維護於每周二 10:00 ~ 12:00 柏金包活動開始囉，詳情請於金金財寶官網 linegame.9453vip.com 查閱 喜從天降! 天天玩，週週送高額寶幣!'
];

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <div id="banner" class="max-w-inherit w-full mt-14 h-fit">
        <Carousel :autoplay="3000" :wrap-around="true">
            <Slide v-for="(banner, index) in banners" :key="`banner__${index}`">
                <a :href="banner.link" target="_blank">
                    <img :src="banner.image" alt="" />
                </a>
            </Slide>

            <template #addons>
                <div
                    class="left-shadow w-[58px] h-full absolute top-0 left-0"
                ></div>
                <div
                    class="right-shadow w-[58px] h-full absolute top-0 right-0"
                ></div>
                <Navigation class="text-[#ffffff]" />

                <!-- 跑馬燈 -->
                <div class="news-ticker">
                    <div class="flex items-center">
                        <Volume2 class="w-12 h-fit pl-1" />
                        <div class="marquee-container">
                            <div class="overlay"></div>
                            <div class="marquee m-w-[287%]">
                                <div
                                    v-for="item in announcements"
                                    :key="item.id"
                                    class="text"
                                >
                                    ✤ {{ item }} ✤
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 底部打光 -->
                <div class="banner-bottom-mask"></div>
            </template>
        </Carousel>
    </div>
</template>

<style scoped>
.carousel_item-title {
    transform: translate(-20px, 10px) scale(1);
}

.banner-bottom-mask {
    width: 100%;
    height: 20px;
    background-image: linear-gradient(
        to bottom,
        rgba(255, 248, 228, 0) 0%,
        #000000
    );
    position: absolute;
    bottom: 0px;
    left: 0;
    z-index: 0;
}

/* 跑馬燈容器 */
.news-ticker {
    width: 100%;
    overflow: hidden;
    position: absolute;
    bottom: 2px;
    left: 0;
    z-index: 8;
    color: #fafafa;
}

/* 整個跑馬燈的進場動畫 */
.marquee-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    position: relative;

    /* 進場動畫：從右邊滑入 */
    animation: slide-in 1s ease-out;
}

/* 文字內容的滾動 */
.marquee {
    display: flex;
    flex-direction: row;
    align-items: center;
    white-space: nowrap;
    position: relative;
    min-width: 100%;
    animation: marquee-scroll 25s linear infinite; /* 控制滾動速度 */
}

/* 單個文字區塊 */
.text {
    display: inline-block;
    margin-left: 20px;
    font-size: 14px;
    color: #fff8e4;
    text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
}

/* 第一段：整個跑馬燈容器進場 */
@keyframes slide-in {
    0% {
        transform: translateX(100%); /* 初始時完全在畫面外 */
    }
    100% {
        transform: translateX(99%); /* 移動到畫面內 */
    }
}

/* 第二段：文字內容開始滾動 */
@keyframes marquee-scroll {
    0% {
        transform: translateX(99%);
    }
    100% {
        transform: translateX(-250%);
    }
}

/* vue3-carousel */
.carousel__item {
    min-height: 177px;
    width: 100%;
    background-color: var(--vc-clr-primary);
    color: var(--vc-clr-white);
    display: flex;
    justify-content: center;
    align-items: center;
}

.left-shadow {
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.5) 0%,
        rgba(0, 0, 0, 0.0001) 100%
    );
}

.right-shadow {
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.0001) 0%,
        rgba(0, 0, 0, 0.5) 100%
    );
}
</style>
