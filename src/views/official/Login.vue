<script setup>
import AOS from 'aos';
import { LaptopMinimalCheck } from 'lucide-vue-next';
import EventDialog from '@/components/visuals/Dialog/EventDialog.vue';
import { onMounted, ref, useTemplateRef } from 'vue';
import { lineLogin, getLineToken, getLineUserProfile } from '@/api/login/line';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'vue-router';
import { openPlayNow } from '@/utils/common';

const images = [
    new URL('@/assets/images/official/slogan_01.png', import.meta.url).href,
    new URL('@/assets/images/official/slogan_05.png', import.meta.url).href
];

const features = [
    {
        title: 'LINE 官方認證，金金財寶正統保證',
        content:
            '金金財寶娛樂城深受玩家喜愛，品牌口碑迅速擴散，然而市場上開始出現各種仿冒平台，嚴重損害消費者的權益。金金財寶是獲得 LINE 官方認證的娛樂城，綠盾標章是正派經營的最佳證明，請認明LINE 綠盾認證，選擇真正值得信賴的金金財寶娛樂城！',
        images: new URL(
            '@/assets/images/features/features_09.png',
            import.meta.url
        ).href
    },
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
            '@/assets/images/features/features_03.png',
            import.meta.url
        ).href
    },
    {
        title: '紅包天天送，驚喜不間斷！',
        content:
            '小襄每天會在聊天室內隨機發送紅包，公會成員齊聚搶紅包，讓遊戲瞬間升溫，氣氛熱鬧到不行，讓你天天都有好運氣！',
        images: new URL(
            '@/assets/images/features/features_04.png',
            import.meta.url
        ).href
    },
    {
        title: '美女主播互動系統，精彩陪玩！',
        content:
            '每週特別安排人氣美女直播主陪玩家互動遊戲，線上陪打、輕鬆聊天，讓玩家不僅能享受遊戲樂趣，還能參與各種專屬活動，領取超值直播紅包，享受雙重驚喜！',
        images: new URL(
            '@/assets/images/features/features_05.png',
            import.meta.url
        ).href
    },
    {
        title: '機台更新快速，遊戲永遠玩不膩！',
        content:
            '金金財寶娛樂城持續引進全新遊戲機台，每週定期上架最新玩法，從經典老虎機到創新遊戲機制，讓您每次登入都有新鮮驚喜！無論是視覺特效、遊戲題材，還是刺激的過關設計，絕對滿足您的遊戲慾望，讓您盡情探索、永不無聊！',
        images: new URL(
            '@/assets/images/features/features_06.png',
            import.meta.url
        ).href
    },
    {
        title: '遊戲氛圍營造，樂趣再加倍',
        content:
            '金金財寶娛樂城的遊戲設計充滿視覺與聽覺雙重享受，從逼真的遊戲畫面到充滿節奏感的音效，每一次旋轉、每一個中獎瞬間，都帶來身臨其境的遊戲體驗，讓您沉浸在絕妙的娛樂氛圍中，樂趣無限放大！',
        images: new URL(
            '@/assets/images/features/features_07.png',
            import.meta.url
        ).href
    },
    {
        title: '玩法多樣，滿足不同心情需求',
        content:
            '想挑戰刺激？選擇經典老虎機！想輕鬆放鬆？捕魚遊戲最適合！想一決勝負？真人百家滿足您的競技心！金金財寶提供各式遊戲風格，無論您是想尋找刺激、放鬆心情，或是消磨時間，都能找到最適合的選擇，陪您度過每一個愉快時光！',
        images: new URL(
            '@/assets/images/features/features_08.png',
            import.meta.url
        ).href
    }
];

const partner = [
    new URL('@/assets/images/partner/applepay.png', import.meta.url).href,
    new URL('@/assets/images/partner/googlepay.png', import.meta.url).href,
    new URL('@/assets/images/partner/linepay.png', import.meta.url).href,
    new URL('@/assets/images/partner/funpoint.png', import.meta.url).href,
    new URL('@/assets/images/partner/mycard.png', import.meta.url).href,
    new URL('@/assets/images/partner/bl.png', import.meta.url).href,
    new URL('@/assets/images/partner/bng.png', import.meta.url).href,
    new URL('@/assets/images/partner/gr.png', import.meta.url).href,
    new URL('@/assets/images/partner/i8.png', import.meta.url).href,
    new URL('@/assets/images/partner/qt.png', import.meta.url).href,
    new URL('@/assets/images/partner/rsg.png', import.meta.url).href,
    new URL('@/assets/images/partner/gio.png', import.meta.url).href,
    new URL('@/assets/images/partner/pxpayplus.png', import.meta.url).href
];

const games = [
    {
        title: '老虎機',
        link: 'tiger',
        images: new URL(
            '@/assets/images/official/index_slot.jpg',
            import.meta.url
        ).href
    },
    {
        title: '捕魚機',
        link: 'fish',
        images: new URL(
            '@/assets/images/official/index_arcade.jpg',
            import.meta.url
        ).href
    },
    {
        title: '棋牌',
        link: 'board',
        images: new URL(
            '@/assets/images/official/index_poker.jpg',
            import.meta.url
        ).href
    },
    {
        title: '休閒益智',
        link: 'casual',
        images: new URL(
            '@/assets/images/official/index_sport.jpg',
            import.meta.url
        ).href
    }
];

const uStore = useUserInfoStore();
const aStore = useAuthStore();

const showEventDialog = ref(false);
const currentImageIndex = ref(0);

const startImageRotation = () => {
    setInterval(() => {
        currentImageIndex.value = (currentImageIndex.value + 1) % images.length;
    }, 3000);
};

const handleLineCallback = async () => {
    const router = useRouter();
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (!code) {
        return;
    }

    try {
        const tokenResult = await fetchLineToken(code);
        if (tokenResult) {
            await handleUserProfile(tokenResult, router);
        }
    } catch (err) {
        console.error(err);
    }
};

const fetchLineToken = async (code) => {
    const clientId = import.meta.env.VITE_LINE_CLIENT_ID;
    const clientSecret = import.meta.env.VITE_LINE_CLIENT_SECRET;
    const redirectUri = import.meta.env.VITE_LINE_REDIRECT_URI;

    try {
        const result = await getLineToken({
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: redirectUri,
            client_id: clientId,
            client_secret: clientSecret
        });

        return result.data;
    } catch (err) {
        console.error(err);
    }
};

const handleUserProfile = async (tokenResult, router) => {
    const accessToken = tokenResult.access_token;
    aStore.setLineAuthToken(tokenResult);

    try {
        const response = await getLineUserProfile(accessToken);
        if (response.data) {
            uStore.setLineProfile(response.data);

            await handleLineLogin(tokenResult, response.data);
            // 清除 query string
            router.replace({ path: window.location.pathname, query: {} });
        }
    } catch (err) {
        console.error(err);
    }
};

const handleLineLogin = async (tokenResult, userProfile) => {
    const payload = {
        device_id: '',
        id_token: tokenResult.id_token,
        line_user_profile: {
            displayName: userProfile.displayName,
            userId: userProfile.userId,
            pictureUrl: userProfile.pictureUrl,
            statusMessage: userProfile.statusMessage
        },
        platform_code: '00000000-0000-0000-0000-000000000001' // 暫時固定
    };

    try {
        const res = await lineLogin(payload);
        uStore.setOfficialProfile(res.data.data);

        uStore.setLoginStatus(true);
    } catch (err) {
        console.error(err);
    }
};

const isShowReminderDialog = () => {
    const isChecked = localStorage.getItem('hideReminder');
    if (!isChecked) {
        showEventDialog.value = true;
    }
};

onMounted(async () => {
    AOS.init();
    startImageRotation();
    isShowReminderDialog();
    await handleLineCallback();
});
</script>

<template>
    <main class="flex flex-col w-full">
        <div
            class="relative h-[800px] w-screen bg-main bg-cover bg-no-repeat bg-top"
        >
            <transition-group
                name="fade"
                tag="div"
                class="flex justify-center relative"
            >
                <img
                    v-for="(image, index) in images"
                    :key="index"
                    :src="image"
                    alt=""
                    class="max-w-[900px] sm:max-w-none absolute sm:top-0 top-20 animate-zoomInOut"
                />
            </transition-group>
            <div
                class="absolute inset-y-0 bg-maskA w-full bg-no-repeat bg-cover bg-bottom"
            ></div>
        </div>
        <section
            class="flex flex-col items-center gap-y-60 w-full pt-20 relative bg-maskB bg-no-repeat bg-cover z-10"
        >
            <img
                data-aos="fade-up"
                data-aos-delay="10"
                data-aos-duration="2000"
                class="-z-10 absolute -top-24 right-10 lg:-top-48 lg:right-20 w-1/3"
                src="@/assets/images/official/floating_01.png"
                alt=""
            />

            <img
                class="-z-10 absolute left-0 lg:top-80 lg:-left-64 animate-panahama-spin w-1/3"
                src="@/assets/images/official/floating_05.png"
                alt=""
            />

            <div
                class="hidden absolute top-12 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-28 w-2/4 min-w-full lg:flex justify-center items-center mx-auto gap-x-6 bg-jackpot03 bg-center bg-no-repeat"
            >
                <div class="flex flex-col w-fit items-center gap-y-2">
                    <img
                        class="w-28 h-28"
                        src="@/assets/images/official/u2xymtx.png"
                        alt=""
                    />
                    <span class="text-lightYellow text-lg">掃描LINE登入</span>
                </div>
                <span class="text-2xl text-lightYellow">或</span>
                <button
                    class="px-6 py-4 bg-gradient-emerald shadow-custom-glow text-white text-shadow-custom text-2xl rounded-2xl"
                    tpye="button"
                    @click="openPlayNow"
                >
                    網頁版立即玩
                </button>
            </div>
            <div
                class="absolute top-4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex justify-center items-center lg:hidden"
            >
                <button
                    class="flex flex-col items-center px-16 py-4 bg-gradient-emerald shadow-custom-glow text-white text-shadow-custom text-2xl rounded-2xl"
                >
                    <LaptopMinimalCheck class="shadow-2xl" :size="48" />
                    <span class="text-2xl font-bold">網頁版</span>
                </button>
            </div>
            <div class="pt-60 px-4">
                <div
                    data-aos="fade-up"
                    data-aos-delay="50"
                    data-aos-duration="1000"
                    class="w-full lg:w-2/5 flex lg:justify-center"
                >
                    <div class="relative">
                        <p
                            class="relative text-left text-5xl font-bold text-shadow-title after:absolute after:content-[''] after:w-20 after:h-2 after:bg-red-600 after:bottom-1 after:ml-4"
                        >
                            平台特色
                        </p>
                        <span
                            class="-z-10 absolute -top-20 lg:-top-28 lg:-bottom-8 left-0 text-transparent text-[72px] lg:text-[120px] text-stroke-title font-bold font-stretch-90"
                        >
                            Features
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="150"
                    data-aos-duration="1500"
                    class="lg:w-3/4 flex flex-col lg:flex-row flex-wrap justify-around mx-auto mt-12"
                >
                    <li
                        v-for="(feature, index) in features"
                        :key="`feature__${index}`"
                        class="lg:w-1/3 text-left flex flex-col gap-y-2 p-6"
                    >
                        <img class="w-32 h-32" :src="feature.images" alt="" />
                        <h6>{{ feature.title }}</h6>
                        <p
                            class="text-[15px] leading-relaxed opacity-70 text-coffee"
                        >
                            {{ feature.content }}
                        </p>
                    </li>
                </ul>
                <!-- <div class="flex w-[300px] h-[300px]">
                    <img
                        src="@/assets/images/official/qr-code.png"
                        alt=""
                        class="qr-code"
                    />
                </div>
                <p>LINE 應用程式專用功能</p>
                <p>請用 LINE 掃描行動條碼來顯示內容</p> -->
            </div>
            <div class="flex flex-col w-full px-4 gap-y-20">
                <div class="w-full lg:w-2/5 flex lg:justify-center">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        class="relative"
                    >
                        <p
                            class="relative text-left text-5xl font-bold text-shadow-title after:absolute after:content-[''] after:w-20 after:h-2 after:bg-red-600 after:bottom-1 after:ml-4"
                        >
                            精選遊戲
                        </p>
                        <span
                            class="-z-10 absolute -top-20 lg:-top-28 lg:-bottom-8 left-0 text-transparent text-[72px] lg:text-[120px] text-stroke-title font-bold font-stretch-90"
                        >
                            Games
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="800"
                    data-aos-duration="1500"
                    class="md:w-2/3 flex flex-wrap lg:flex-nowrap justify-around gap-8 mx-auto"
                >
                    <li
                        v-for="(game, index) in games"
                        :key="`game__${index}`"
                        class="w-[200px] lg:w-[300px] flex justify-center relative z-10 overflow-hidden rounded-2xl before:absolute before:-translate-y-2/3 before:-translate-x-3/4 before:z-[2] before:block before:w-1/2 before:h-full before:bg-gradient-shine before:skew-x-[-25deg] before:hover:will-change-transform before:hover:animate-shine after:absolute after:contents-[''] after:w-0 after:h-0 after:border-t-[80px] after:border-l-[120px] after:border-transparent after:border-l-red-600 after:left-0 after:bottom-0"
                    >
                        <RouterLink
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
                        </RouterLink>
                    </li>
                </ul>
            </div>
            <div class="flex flex-col w-full px-4">
                <div
                    data-aos="fade-up"
                    data-aos-delay="500"
                    data-aos-duration="1000"
                    class="w-full lg:w-2/5 flex lg:justify-center"
                >
                    <div class="relative">
                        <p
                            class="relative text-left text-5xl font-bold text-shadow-title after:absolute after:content-[''] after:w-20 after:h-2 after:bg-red-600 after:bottom-1 after:ml-4"
                        >
                            合作夥伴
                        </p>
                        <span
                            class="-z-10 absolute -top-20 lg:-top-28 lg:-bottom-8 left-0 text-transparent text-[72px] lg:text-[120px] text-stroke-title font-bold font-stretch-90"
                        >
                            Partner
                        </span>
                    </div>
                </div>
                <ul
                    data-aos="fade-up"
                    data-aos-delay="800"
                    data-aos-duration="1000"
                    class="w-2/3 flex flex-wrap justify-around gap-8 mx-auto mt-10"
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
        <div
            class="hidden xl:flex flex-col fixed z-20"
            :class="[uStore.isLoggin ? 'bottom-4' : 'bottom-36']"
        >
            <RouterLink to="/topup-points">
                <img
                    class="h-36"
                    src="@/assets/images/official/150a.png"
                    alt=""
                />
            </RouterLink>
            <RouterLink
                v-if="uStore.isLoggin"
                :to="{
                    name: 'event-birkin',
                    params: { name: 'BirkinChallenge' }
                }"
            >
                <img
                    class="h-fit w-fit"
                    src="@/assets/images/event/birkin/event.png"
                    alt=""
                />
            </RouterLink>
        </div>
        <div class="hidden xl:block fixed z-20 bottom-36 right-10">
            <div class="flex flex-col items-center">
                <div
                    class="bg-jackpot01 bg-contain bg-bottom p-4 bg-no-repeat text-white flex justify-center items-center text-sm h-12"
                >
                    掃描QR code直接體驗
                </div>
                <img
                    class="w-40 p-2 bg-white rounded-2xl shadow-2xl"
                    src="@/assets/images/official/u2xymtx_B.png"
                    alt=""
                />
            </div>
        </div>
    </main>
    <EventDialog v-model="showEventDialog" />
</template>

<style scoped>
.diveder-mini {
    width: 88px;
    height: 8px;
    background-color: #fbc323;
    position: relative;
    left: calc(50% - 44px);
    top: 0;
}

.qr-code {
    background-size: contain;
    background-repeat: no-repeat;
    width: 300px;
    height: 300px;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 1s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>
