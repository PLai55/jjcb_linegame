import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { createRouter, createWebHistory } from 'vue-router';

// Official 頁面的選單
export const officialMenuItems = [
    {
        path: '/event',
        name: 'event',
        component: () => import('@/views/official/Event.vue'),
        label: '最新活動',
        redirect: '/event/morisawa_kana',
        children: [
            {
                path: 'morisawa_kana',
                name: 'event-morisawa_kana',
                component: () => import('@/views/official/event/Star.vue')
            },
            {
                path: 'gold',
                name: 'event-gold',
                component: () => import('@/views/official/event/Gold.vue')
            },
            {
                path: 'recommend',
                name: 'event-recommend',
                component: () => import('@/views/official/event/Recommend.vue')
            },
            {
                path: 'charge',
                name: 'event-charge',
                component: () => import('@/views/official/event/Charge.vue')
            },
            {
                path: 'lucky',
                name: 'event-lucky',
                component: () => import('@/views/official/event/Lucky.vue')
            }
        ]
    },
    {
        path: '/ranking-list',
        name: 'ranking-list',
        component: () => import('@/views/official/RankingList.vue'),
        label: '排行榜'
    },
    {
        path: '/about-game',
        name: 'about-game',
        component: () => import('@/views/official/AboutGame.vue'),
        label: '遊戲介紹'
    },
    {
        path: '/topup-points',
        name: 'topup-points',
        component: () => import('@/views/official/TopupPoints.vue'),
        label: '儲值點數'
    },
    {
        path: '/VIP',
        name: 'VIP',
        component: () => import('@/views/official/VIP.vue'),
        label: 'VIP說明'
    },
    {
        path: '/club-rules',
        name: 'club-rules',
        component: () => import('@/views/official/ClubInformation.vue'),
        label: '公會說明'
    },
    {
        path: '/personal-center',
        name: 'personal-center',
        component: () => import('@/views/official/PersonalCenter.vue'),
        label: '序號兌換'
    }
];

// official 導向遊戲大廳的登入頁
export const officialLoginItem = {
    path: '/login',
    name: 'login',
    component: () => import('@/views/official/Login.vue'),
    label: '註冊/登入'
};

// official 其他靜態資訊頁面
export const officialOthers = [
    {
        path: '/service',
        name: 'service',
        component: () => import('@/views/official/Service.vue'),
        label: '服務支援中心'
    },
    {
        path: '/personal-center',
        name: 'personal-center',
        component: () => import('@/views/official/PersonalCenter.vue')
    },
    {
        path: '/telegram-login',
        name: 'telegram-login',
        component: () => import('@/components/auth/end.vue')
    }
];

// 遊戲大廳的登入頁
export const playNowItem = [
    {
        path: 'login',
        name: 'play-now-login',
        component: () => import('@/views/play-now/Login.vue'),
        label: '網頁版立即玩'
    },
    {
        path: 'lobby',
        name: 'play-now-lobby',
        component: () => import('@/views/play-now/Lobby.vue')
    },
    {
        path: 'game-iframe',
        name: 'game-iframe',
        component: () => import('@/views/play-now/GameIframe.vue')
    },
    {
        path: 'charge/success',
        name: 'charge-success',
        component: () => import('@/views/play-now/Success.vue')
    },
    {
        path: 'charge/fail',
        name: 'charge-fail',
        component: () => import('@/views/play-now/Fail.vue')
    },
    {
        path: 'charge/wait-credit',
        name: 'charge-wait-credit',
        component: () => import('@/views/play-now/WaitCredit.vue')
    },
    {
        path: 'telegram-login',
        name: 'telegram-login',
        component: () => import('@/components/play-now/auth/end.vue')
    }
];

// 設定路由
const routes = [
    {
        path: '/',
        name: 'official',
        component: () => import('@/views/official/layout/OfficialLayout'),
        children: [
            {
                path: '',
                name: 'official-default',
                redirect: '/login'
            },
            ...officialMenuItems, // 用於 official nav bar 選單的群組
            officialLoginItem, // 獨立按鈕
            ...officialOthers // 其他頁面
        ]
    },
    {
        path: '/play-now',
        name: 'play-now',
        component: () => import('@/views/play-now/layout/PlayNowLayout'),
        children: [
            {
                path: '',
                name: 'play-now-default',
                redirect: '/play-now/login'
            },
            ...playNowItem
        ]
    },
    {
        path: '/:catchAll(.*)*',
        name: 'not-found',
        component: () => import('@/views/NotFound.vue')
    }
];

// 路由配置
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }
        // 如果路由以 /event 開頭，不自動滾動
        if (to.path.startsWith('/event')) {
            return false;
        }
        if (to.query.link) {
            return false; // 禁止自動滾動
        }
        return { top: 0, behavior: 'smooth' };
    }
});

// 權限保護: 沒有 token 禁止進入遊戲大廳頁面
router.beforeEach(async (to, from, next) => {
    const uStore = useUserInfoStore();
    const isOfficialLogin = uStore.isLoggin;

    //  `/play-now/login` 允許訪問
    if (to.path === '/play-now/login') {
        return next();
    }

    if (to.path === '/play-now/lobby' && isOfficialLogin === 'true') {
        return next();
    }

    return next();
});

export default router;
