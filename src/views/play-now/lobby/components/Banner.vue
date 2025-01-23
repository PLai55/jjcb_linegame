<script setup>
import { ref, onMounted } from 'vue';
import { Volume2 } from 'lucide-vue-next';
import { Carousel, Navigation, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';
import { announcement } from '@/api/kanban/announcement'; // 公告(跑馬燈)
import { banner } from '@/api/kanban/banner'; // 輪播圖

const emit = defineEmits(['componentLoaded']);

// const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
// console.log('apiBaseUrl', apiBaseUrl);
const banners = ref([
    {
        image: new URL(
            '@/assets/images/event/birkin/banner_01.webp',
            import.meta.url
        ),
        link: `${import.meta.env.VITE_GO_API_BASE_URL}/event/BirkinChallenge`
    }
]);

// const banners = ref([]);

const announcements = ref([]);
const getAnnouncement = async () => {
    try {
        const res = await announcement();
        if (res.status === 'ok' && res.data?.list) {
            announcements.value = res.data.list;
            console.log(announcements.value);
        }
    } catch (error) {
        console.error('error', error);
    }
};

const getBanneers = async () => {
    try {
        const res = await banner();
        if (res.status === 'ok' && res.data?.list) {
            banners.value = res.data.list;
            // 預家載圖片
            await preloadImages(res.data.list.map((banner) => banner.imageH5));
        }
    } catch (error) {
        console.error('error', error);
    }
};

const preloadImages = async (imageUrls) => {
    const promises = imageUrls.map((url) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = `${apiBaseUrl}/file/${url}`;
        });
    });
    await Promise.all(promises);
};

onMounted(() => {
    emit('componentLoaded');
    getAnnouncement();
    // getBanneers();
});
</script>

<template>
    <div id="banner" class="w-full h-[177px]">
        <Carousel :autoplay="3000" :wrap-around="true">
            <!-- 將這裡的數字改為你想要的切換速度 -->
            <Slide v-for="(banner, index) in banners" :key="`banner__${index}`">
                <a :href="banner.link" target="_blank">
                    <img :src="banner.image" alt="" />
                </a>
                <!-- <div
                    class="carousel__item w-full h-full overflow-hidden bg-[#001b3b] m-0 p-0"
                >
                    <div
                        class="carousel_item-fill-bg w-full h-full bg-center bg-cover relative"
                        :style="{
                            backgroundImage: `url(${apiBaseUrl}/file/${banner.imageH5})`
                        }"
                        @load="imageLoaded = true"
                    ></div>
                </div> -->
            </Slide>

            <template #addons>
                <div
                    class="left-shadow w-[58px] h-[177px] absolute top-0 left-0"
                ></div>
                <div
                    class="right-shadow w-[58px] h-[177px] absolute top-0 right-0"
                ></div>
                <Navigation class="text-[#ffffff]" />

                <!-- 跑馬燈 -->
                <div class="news-ticker">
                    <div class="news">
                        <Volume2 class="w-[22px] h-[22px]" />
                        <div class="marquee-container">
                            <div class="overlay"></div>
                            <div class="marquee m-w-[287%]">
                                <div
                                    v-for="item in announcements"
                                    :key="item.id"
                                    class="text"
                                >
                                    ✤ {{ item.title }} ✤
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

/* .news-ticker {
    width: 100%;
    height: 48px;
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    flex-direction: row;
    padding: 0 12px;
    position: absolute;
    bottom: 2px;
    left: 0;
    z-index: 8;
    color: #fafafa;

    .news {
        width: 100%;
        height: 24px;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;

        .marquee-container {
            overflow-x: hidden;
            display: flex;
            flex-direction: row;
            position: relative;
            width: 100%;
        }

        .marquee {
            visibility: visible;
            flex: 0 0 auto;
            min-width: 100%;
            z-index: 1;
            display: flex;
            flex-direction: row;
            align-items: center;
            animation: slide 180s linear infinite;

            .text {
                display: inline-block;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 12px;
                color: #fff8e4;
                text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
                margin-left: 8px;
            }
        }
    }
} */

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
    animation: marquee-scroll 20s linear infinite; /* 控制滾動速度 */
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
        transform: translateX(-100%);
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
