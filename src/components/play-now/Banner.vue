<script setup>
import { eventList } from '@/api/event';
import { list } from '@/api/newsticker';
import constant from '@/utils/constant';
import { Volume2 } from 'lucide-vue-next';
import { onMounted, ref } from 'vue';
import { Carousel, Navigation, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';

const emit = defineEmits(['componentLoaded']);

const banners = ref([]);

const announcements = [
    '金金財寶娛樂城例行性維護於每周二 10:00 ~ 12:00 柏金包活動開始囉，詳情請於金金財寶官網 linegame.9453vip.com 查閱 喜從天降! 天天玩，週週送高額寶幣!'
];

async function getEventList() {
    try {
        const result = await eventList();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const list = data
                ?.reduce((acc, cur) => {
                    if (cur.event_pic !== '') {
                        acc.push(cur);
                    }
                    return acc;
                }, [])
                .sort((a, b) => a.sid - b.sid);

            banners.value = list;
        }
    } catch (err) {
        console.error(err);
    }
}

async function getMarqueeList() {
    try {
        const result = await list();

        console.log(result);
    } catch (err) {
        console.error(err);
    }
}

onMounted(async () => {
    await getEventList();
    await getMarqueeList();
    emit('componentLoaded');
});
</script>

<template>
    <div id="banner" class="max-w-inherit w-full mt-14 h-fit">
        <Carousel :autoplay="3000" :wrap-around="true">
            <Slide v-for="(banner, index) in banners" :key="`banner__${index}`">
                <a :href="banner.event_link" target="_blank">
                    <img :src="banner.event_pic" alt="" />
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
