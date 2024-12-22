<script setup>
import { ref, onMounted } from 'vue';
import { Volume2 } from 'lucide-vue-next';
import { defineComponent } from 'vue';
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';
import banner_1 from '@/assets/images/play-now/banner-01.png';
import banner_2 from '@/assets/images/play-now/banner-02.png';
import banner_3 from '@/assets/images/play-now/banner-03.png';
import banner_4 from '@/assets/images/play-now/banner-04.png';
import banner_5 from '@/assets/images/play-now/banner-05.png';
import banner_6 from '@/assets/images/play-now/banner-06.png';
import banner_7 from '@/assets/images/play-now/banner-07.png';
import banner_8 from '@/assets/images/play-now/banner-08.png';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded, setLoaded } = useLoading('banner', emit);

const banners = ref([
    {
        bgImg: banner_1
    }
    // {
    //     bgImg: banner_2
    // },
    // {
    //     bgImg: banner_3
    // },
    // {
    //     bgImg: banner_4
    // },
    // {
    //     bgImg: banner_5
    // },
    // {
    //     bgImg: banner_6
    // },
    // {
    //     bgImg: banner_7
    // },
    // {
    //     bgImg: banner_8
    // }
]);

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <div id="banner" class="w-full h-[177px] mt-[56px]">
        <Carousel :autoplay="0" :wrap-around="true">
            <Slide v-for="(banner, index) in banners" :key="index">
                <div
                    class="carousel__item w-full h-full overflow-hidden bg-[#001b3b] m-0 p-0"
                >
                    <div
                        class="carousel_item-fill-bg w-full h-full bg-center bg-cover relative"
                        :style="{
                            backgroundImage: 'url(' + banner.bgImg + ')'
                        }"
                    ></div>
                    <!-- <div
                        class="carousel_item-title w-[200px] h-[108px] bg-cover absolute right-[12px] bottom-[40px]"
                        :style="{
                            backgroundImage: 'url(' + banner.titleImg + ')'
                        }"
                    ></div> -->
                </div>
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
                            <!-- TODO: 設置維修情境的底色 -->
                            <div class="overlay"></div>
                            <div class="marquee m-w-[287%]">
                                <div class="text">
                                    ✤ 五一勞動節，跳動奮鬥的靈魂！ ✤
                                </div>
                                <div class="text">
                                    ✤ 2024/5月商城例行性維護公告 ✤
                                </div>
                                <div class="text">
                                    ✤ 針對近期冒用本公司名義、商標等事件之聲明 ✤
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
    height: 24px;
    background-image: linear-gradient(
        to bottom,
        rgba(255, 248, 228, 0) 2%,
        #fff8e4
    );
    position: absolute;
    bottom: -2px;
    left: 0;
    z-index: 0;
}

.news-ticker {
    width: 100%;
    height: 48px;
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    flex-direction: row;
    padding: 0 12px;
    position: absolute;
    bottom: 24px;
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
            animation: slide 30s linear infinite;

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
}

@keyframes slide {
    0% {
        transform: translateX(100%);
    }
    1% {
        transform: translateX(50%);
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
