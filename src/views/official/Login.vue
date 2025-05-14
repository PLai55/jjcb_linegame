<script setup>
import { useLineLogin } from '@/composables/useLineLogin';
import { useUTMSource } from '@/composables/useUTMSource';
import { openPlayNow } from '@/utils/common';
import AOS from 'aos';
import { onMounted } from 'vue';
import { LaptopMinimalCheck } from 'lucide-vue-next';
const images = [
    new URL('@/assets/images/official/slogan_01.webp', import.meta.url).href
];

const features = [
    {
        title: '用 LINE 就能玩，輕鬆開啟遊戲新體驗！',
        content:
            '只要手機安裝 LINE，無需繁瑣操作，開啟金金財寶官方帳號，即可立即暢玩上百款人氣遊戲，包含老虎機、真人百家、競猜遊戲、捕魚遊戲等多種玩法，帶給玩家獨一無二的遊戲體驗！',
        images: new URL(
            '@/assets/images/features/features_01.png',
            import.meta.url
        ).href
    },
    {
        title: '免下載、零安裝，一秒開玩！',
        content:
            '與市面上其他娛樂平台不同，金金財寶遊戲機台無需下載任何程式，也不用安裝應用，只需打開 LINE，透過金金財寶官方帳號，即可快速開啟，享受流暢無阻的遊戲體驗！',
        images: new URL(
            '@/assets/images/features/features_02.png',
            import.meta.url
        ).href
    },
    {
        title: '打老虎機，邊玩邊聊天！',
        content:
            '在金金財寶，您可以一邊遊戲、一邊與其他玩家互動，贏錢時與朋友分享喜悅，輸了也能彼此安慰，氣氛輕鬆又熱鬧！若中獎時，更有機會獲得額外的炫富驚喜好禮，讓每場遊戲更加精彩！',
        images: new URL(
            '@/assets/images/features/features_03.webp',
            import.meta.url
        ).href
    },
    {
        title: '紅包天天送，驚喜不間斷！',
        content:
            '小襄每天會在聊天室內隨機發送紅包，公會成員齊聚搶紅包，讓遊戲瞬間升溫，氣氛熱鬧到不行，讓你天天都有好運氣！',
        images: new URL(
            '@/assets/images/features/features_04.webp',
            import.meta.url
        ).href
    },
    {
        title: '美女主播互動系統，精彩陪玩！',
        content:
            '每週特別安排人氣美女直播主陪玩家互動遊戲，線上陪打、輕鬆聊天，讓玩家不僅能享受遊戲樂趣，還能參與各種專屬活動，領取超值直播紅包，享受雙重驚喜！',
        images: new URL(
            '@/assets/images/features/features_05.webp',
            import.meta.url
        ).href
    },
    {
        title: '機台更新快速，遊戲永遠玩不膩！',
        content:
            '金金財寶娛樂城持續引進全新遊戲機台，從經典老虎機到創新遊戲機制，讓您每次登入都有新鮮驚喜！無論是視覺特效、遊戲題材，還是刺激的過關設計，絕對滿足您的遊戲慾望，讓您盡情探索、永不無聊！',
        images: new URL(
            '@/assets/images/features/features_06.webp',
            import.meta.url
        ).href
    },
    {
        title: '遊戲氛圍營造，樂趣再加倍',
        content:
            '金金財寶娛樂城的遊戲設計充滿視覺與聽覺雙重享受，從逼真的遊戲畫面到充滿節奏感的音效，每一次旋轉、每一個中獎瞬間，都帶來身臨其境的遊戲體驗，讓您沉浸在絕妙的娛樂氛圍中，樂趣無限放大！',
        images: new URL(
            '@/assets/images/features/features_07.webp',
            import.meta.url
        ).href
    },
    {
        title: '玩法多樣，滿足不同心情需求',
        content:
            '想挑戰刺激？選擇經典老虎機！想輕鬆放鬆？捕魚遊戲最適合！想一決勝負？真人百家滿足您的競技心！金金財寶提供各式遊戲風格，無論您是想尋找刺激、放鬆心情，或是消磨時間，都能找到最適合的選擇，陪您度過每一個愉快時光！',
        images: new URL(
            '@/assets/images/features/features_08.webp',
            import.meta.url
        ).href
    }
];

const partner = [
    new URL('@/assets/images/partner/astar.webp', import.meta.url).href,
    new URL('@/assets/images/partner/atg.webp', import.meta.url).href,
    new URL('@/assets/images/partner/gash.webp', import.meta.url).href,
    new URL('@/assets/images/partner/linepay.png', import.meta.url).href
];

const games = [
    {
        title: '老虎機',
        link: 'tiger',
        images: new URL(
            '@/assets/images/official/index_slot.webp',
            import.meta.url
        ).href
    },
    {
        title: '捕魚機',
        link: 'fish',
        images: new URL(
            '@/assets/images/official/index_arcade.webp',
            import.meta.url
        ).href
    },
    {
        title: '棋牌',
        link: 'board',
        images: new URL(
            '@/assets/images/official/index_poker.webp',
            import.meta.url
        ).href
    },
    {
        title: '休閒益智',
        link: 'casual',
        images: new URL(
            '@/assets/images/official/index_sport.webp',
            import.meta.url
        ).href
    }
];

const { handleLineCallback, handleUserProfile } = useLineLogin();
const { updateUTMSource } = useUTMSource();

updateUTMSource();
onMounted(async () => {
    const token = sessionStorage.getItem('token');
    if (token) {
        const parseToken = JSON.parse(token);
        await handleUserProfile(parseToken);
    } else {
        await handleLineCallback();
    }
    AOS.init();
});

// 獲取當前網址,用來取得分享連結的並儲存在sessionStorage
const CurrentURL = new URL(window.location.href);
const ClubCode = CurrentURL.searchParams.get('club_code');
const ClubCodeNumer = `club_code=${ClubCode}`;
// console.log('ClubCodeNumer', ClubCodeNumer);

sessionStorage.setItem('ClubCodeNumer', ClubCodeNumer);
</script>

<template>
    <main class="flex flex-col w-full">
        <div class="mt-[70px]">
            <img
                class="hidden lg:block w-full"
                src="@/assets/images/official/banner-desktop.webp"
                alt=""
            />
            <img
                class="block lg:hidden w-full"
                src="@/assets/images/official/banner-mobile-tablet.webp"
                alt=""
            />
        </div>

        <section class="flex flex-col items-center w-full pt-20">
            <div
                class="hidden p-28 rounded-2xl w-2/4 max-w[800px] lg:flex justify-center items-center mx-auto gap-x-6 bg-gradient-to-r from-[#4A3630] to-[#8C745B]"
            >
                <div class="flex flex-col w-fit items-center gap-y-2">
                    <img
                        class="w-28 h-28"
                        src="@/assets/images/official/qrcode.webp"
                        alt=""
                    />
                    <span class="text-[#ECBA71] text-lg">掃描LINE登入</span>
                </div>
                <span class="text-2xl text-white">或</span>
                <button
                    class="px-6 py-4 text-white text-shadow-custom text-2xl rounded-2xl bg-gradient-to-b from-[#FAD0A4] to-[#AB6922]"
                    tpye="button"
                    @click="openPlayNow"
                >
                    網頁版立即玩
                </button>
            </div>
            <div class="lg:hidden">
                <button
                    class="flex flex-col items-center min-w-60 px-12 py-4 text-white text-2xl bg-gradient-to-b from-[#FAD0A4] to-[#AB6922] p-[15px] text-[#fff] rounded-[10px]"
                    type="button"
                    @click="openPlayNow"
                >
                    <LaptopMinimalCheck class="shadow-2xl" :size="48" />
                    <span class="text-2xl font-bold">網頁版</span>
                </button>
            </div>

            <div class="pt-20 px-4">
                <div
                    data-aos="fade-up"
                    data-aos-delay="50"
                    data-aos-duration="1000"
                    class=""
                >
                    <div class="text-center">
                        <p class="text-[#C7A188] lg:text-3xl text-2xl mb-6">
                            Features
                        </p>
                        <span
                            class="text-white lg:text-6xl text-4xl relative before:content-[''] before:absolute before:left-0 before:bottom-[-20px] before:w-full before:h-[10px] before:bg-gradient-to-r before:from-[#EDA23D] before:to-[#65331A]"
                        >
                            平台特色
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="150"
                    data-aos-duration="1500"
                    class="flex flex-wrap max-w-[1360px] gap-x-10 gap-y-6 mx-auto mt-12"
                >
                    <li
                        v-for="(feature, index) in features"
                        :key="`feature__${index}`"
                        class="flex items-center lg:w-[calc(50%-20px)] w-full bg-[#FFFAF7] rounded-xl p-5 gap-[10px] md:gap-[30px] bg-gradient-to-r from-[#4A3630] to-[#8C745B]"
                    >
                        <img
                            class="sm:w-32 sm:h-32 w-14 h-14"
                            :src="feature.images"
                            alt=""
                        />
                        <div>
                            <p
                                class="text-[#ECBA71] sm:text-2xl mb-1 text-[13px]"
                            >
                                {{ feature.title }}
                            </p>
                            <p
                                class="sm:text-lg leading-relaxed text-white text-xs"
                            >
                                {{ feature.content }}
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="flex flex-col w-full px-4 gap-y-20 mt-20">
                <div class="">
                    <div class="text-center">
                        <p class="text-[#C7A188] lg:text-3xl text-2xl mb-6">
                            Games
                        </p>
                        <span
                            class="text-white lg:text-6xl text-4xl relative before:content-[''] before:absolute before:left-0 before:bottom-[-20px] before:w-full before:h-[10px] before:bg-gradient-to-r before:from-[#EDA23D] before:to-[#65331A]"
                        >
                            精選遊戲
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="800"
                    data-aos-duration="1500"
                    class="md:w-2/3 flex flex-wrap lg:flex-nowrap justify-around gap-4 lg:gap-8 mx-auto"
                >
                    <li
                        v-for="(game, index) in games"
                        :key="`game__${index}`"
                        class="shine-effect w-[calc(50%-8px)] lg:w-[300px] flex justify-center relative z-10 overflow-hidden rounded-2xl"
                    >
                        <!-- <RouterLink
                            :to="{
                                path: '/about-game',
                                query: { link: game.link }
                            }"
                            class="w-full flex justify-center"
                        >
                            <div class="relative flex justify-center">
                                <img
                                    class="rounded-2xl shadow-2xl"
                                    :src="game.images"
                                    alt=""
                                />
                                <p
                                    class="absolute z-10 bottom-0 left-0 text-white font-bold text-4xl text-shadow-custom p-4"
                                >
                                    {{ game.title }}
                                </p>
                            </div>
                        </RouterLink> -->
                        <div class="w-full flex justify-center">
                            <div class="relative flex justify-center">
                                <img
                                    class="rounded-2xl shadow-2xl"
                                    :src="game.images"
                                    alt=""
                                />
                                <p
                                    class="absolute z-10 bottom-0 left-0 text-white font-bold text-4xl text-shadow-custom p-4"
                                >
                                    {{ game.title }}
                                </p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="flex flex-col w-full px-4 mb-20 xs:mb-0 mt-20">
                <div
                    data-aos="fade-up"
                    data-aos-delay="500"
                    data-aos-duration="1000"
                    class=""
                >
                    <div class="text-center">
                        <p class="text-[#C7A188] lg:text-3xl text-2xl mb-6">
                            Partner
                        </p>
                        <span
                            class="text-white lg:text-6xl text-4xl relative before:content-[''] before:absolute before:left-0 before:bottom-[-20px] before:w-full before:h-[10px] before:bg-gradient-to-r before:from-[#EDA23D] before:to-[#65331A]"
                        >
                            合作夥伴
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="800"
                    data-aos-duration="1000"
                    class="w-2/3 flex flex-wrap justify-around items-center gap-8 mx-auto mt-10 mb-20"
                >
                    <li
                        v-for="(payment, index) in partner"
                        :key="`payment__${index}`"
                        class="min-w-[175px] w-1/6"
                    >
                        <img :src="payment" alt="" />
                    </li>
                </ul>
            </div>
        </section>
    </main>
</template>
<style scoped>
.shine-effect::before {
    content: '';
    position: absolute;
    transform: translate(-100%, -66%) skewX(-25deg);
    z-index: 2;
    display: block;
    width: 50%;
    height: 200%;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0) 0%,
        rgba(255, 255, 255, 0.3) 100%
    );
    transition: transform 0.6s ease-in-out;
}

.shine-effect:hover::before {
    will-change: transform;
    animation: shine 1s ease-in-out;
}

@keyframes shine {
    0% {
        transform: translateX(-75%) translateY(-66.67%) skewX(-25deg);
    }
    100% {
        transform: translateX(125%) translateY(125%) skewX(-25deg);
    }
}
</style>
