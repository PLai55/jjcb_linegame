<script setup>
import RegisterDialog from '@/components/visuals/Dialog/RegisterDialog.vue';
import { ChevronUp } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { RouterView, useRoute } from 'vue-router';
import { computed, onMounted } from 'vue';
import { openPlayNow } from './utils/common';

const route = useRoute();
const uStore = useUserInfoStore();

const inPlayNowPage = computed(() => {
    return route.path.startsWith('/play-now');
});

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

const loadTrackingScripts = () => {
    // Google Tag Manager
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-HXYPX1GDM8';
    document.head.appendChild(gtagScript);

    const gtagConfigScript = document.createElement('script');
    gtagConfigScript.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-HXYPX1GDM8');
    `;
    document.head.appendChild(gtagConfigScript);

    // Meta Pixel
    const fbqScript = document.createElement('script');
    fbqScript.innerHTML = `
    !(function(f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '853640173460165');
    fbq('track', 'PageView');
    `;
    document.head.appendChild(fbqScript);

    // LINE Tag
    const lineScript = document.createElement('script');
    lineScript.innerHTML = `
    (function(g, d, o) {
        g._ltq = g._ltq || [];
        g._lt = g._lt || function() { g._ltq.push(arguments); };
        var h = location.protocol === 'https:' ? 'https://d.line-scdn.net' : 'http://d.line-cdn.net';
        var s = d.createElement('script');
        s.async = 1;
        s.src = o || h + '/n/line_tag/public/release/v1/lt.js';
        var t = d.getElementsByTagName('script')[0];
        t.parentNode.insertBefore(s, t);
    })(window, document);
    _lt('init', { customerType: 'account', tagId: '4a8cca11-b803-4093-bd56-9904685b06bc' });
    _lt('send', 'pv', ['4a8cca11-b803-4093-bd56-9904685b06bc']);
    _lt('send', 'cv', {
        type: 'Conversion'
    },['c5130273-2a55-42fe-acbc-4d049006ded3'])
    `;
    document.head.appendChild(lineScript);

    // Twitter Conversion Tracking
    const twitterScript = document.createElement('script');
    twitterScript.innerHTML = `
    !(function(e, t, n, s, u, a) {
        e.twq || ((s = e.twq = function() {
        s.exe ? s.exe.apply(s, arguments) : s.queue.push(arguments);
        }), (s.version = '1.1'), (s.queue = []), (u = t.createElement(n)), (u.async = !0),
        (u.src = 'https://static.ads-twitter.com/uwt.js'), (a = t.getElementsByTagName(n)[0]),
        a.parentNode.insertBefore(u, a));
    })(window, document, 'script');
    twq('config', 'p5atg');
    `;
    document.head.appendChild(twitterScript);
};

// 在組件掛載時檢查環境並執行
onMounted(() => {
    if (import.meta.env.VITE_APP_ENV === 'production') {
        loadTrackingScripts();
    }
});
</script>

<template>
    <!-- 此專案結構 Home 首頁 => 進入 Official 官網資訊頁 => 進入 PlayNow 遊戲頁 -->
    <div>
        <div class="w-full h-full">
            <!-- HomeLayout and Home -->
            <RouterView />
        </div>
        <div v-if="!inPlayNowPage" class="flex flex-col fixed z-20 bottom-4">
            <a class="cursor-pointer" @click="openPlayNow()">
                <img
                    class="h-24 xl:h-32"
                    src="@/assets/images/official/150a.png"
                    alt=""
                />
            </a>
            <RouterLink
                :to="{
                    name: 'event-birkin'
                }"
            >
                <img
                    class="h-44 w-44 xl:h-4/5 xl:w-4/5 xl:pl-4"
                    src="@/assets/images/event/birkin/event.png"
                    alt=""
                />
            </RouterLink>
        </div>
        <div
            v-if="!inPlayNowPage"
            class="hidden xl:block fixed z-20 bottom-36 right-10"
        >
            <div class="flex flex-col items-center">
                <div
                    class="bg-jackpot01 bg-contain bg-bottom p-4 bg-no-repeat text-white flex justify-center items-center text-sm h-12"
                >
                    掃描QR code直接體驗
                </div>
                <img
                    class="w-40 p-2 bg-white rounded-2xl shadow-2xl"
                    src="@/assets/images/official/qrcode.png"
                    alt=""
                />
            </div>
        </div>
        <button
            v-if="!inPlayNowPage"
            tyhe="button"
            class="z-10 fixed bottom-12 right-10 lg:right-24 text-shadow-subtle bg-gradient-green shadow-2xl rounded-full p-3"
            @click="scrollToTop"
        >
            <ChevronUp size="32" class="text-white text-2" />
        </button>
    </div>
    <RegisterDialog v-model="uStore.dialog.register" />
</template>
