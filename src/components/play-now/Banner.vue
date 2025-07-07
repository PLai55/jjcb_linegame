<script setup>
import { eventList } from '@/api/event';
import { list } from '@/api/newsticker';
import constant from '@/utils/constant';
import { isAfter, parseISO } from 'date-fns';
import { Volume2 } from 'lucide-vue-next';
import { nextTick, onMounted, ref } from 'vue';
import { Carousel, Navigation, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';

const emit = defineEmits(['componentLoaded']);

const banners = ref([]);
const announcements = ref([]);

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
                .sort((a, b) => b.sort - a.sort);

            banners.value = list;
        }
    } catch (err) {
        console.error(err);
    }
}

async function getMarqueeList() {
    try {
        const result = await list();
        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const now = new Date();
            const marquee = data
                ?.map((item) => {
                    const start = parseISO(item.start_time);
                    const end = parseISO(item.end_time);
                    const isInRange = isAfter(now, start) && isAfter(end, now);

                    if (isInRange) {
                        return {
                            ...item
                        };
                    }
                })
                .sort((a, b) => a.sort - b.sort);

            announcements.value = marquee;
        }
    } catch (err) {
        console.error(err);
    }
}

onMounted(async () => {
    await getEventList();
    await getMarqueeList();

    nextTick(() => {
        const marquee = document.querySelector('.marquee');
        if (marquee) {
            marquee.classList.add('start');
        }
    }, 200);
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

                <Navigation>
                    <template #prev>
                        <button class="custom-prev-btn">
                            <img
                                src="@/assets/images/play-now/left-arrow.webp"
                                alt="Previous"
                                class="h-[50px]"
                            />
                        </button>
                    </template>
                    <template #next>
                        <button class="custom-next-btn">
                            <img
                                src="@/assets/images/play-now/right-arrow.webp"
                                alt="Next"
                            />
                        </button>
                    </template>
                </Navigation>

                <!-- 跑馬燈 -->
                <div class="news-ticker">
                    <div class="flex items-center">
                        <Volume2 class="min-w-6 h-fit pl-1" />
                        <div class="marquee-container">
                            <div class="overlay"></div>
                            <div class="marquee">
                                <div
                                    v-for="item in announcements"
                                    :key="item.id"
                                    class="text"
                                >
                                    {{ item.content }}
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
    animation: none; /* 控制滾動速度 */
}

.marquee.start {
    animation: marquee-scroll 20s linear infinite;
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
