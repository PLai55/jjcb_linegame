import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

// Layout
import HomeLayout from '../views/home/layout/HomeLayout';
import OfficialLayout from '../views/official/layout/OfficialLayout';
import PlayNowLayout from '../views/play-now/layout/PlayNowLayout';

// Pages (Views)
// Home: 首頁宣傳頁面
import Home from '../views/home/Home';

// Official: 靜態資訊頁面
import AboutGame from '../views/official/AboutGame';
import Topic from '../views/official/Topic';
import Operate from '../views/official/Operate';
import TopupPoints from '../views/official/TopupPoints';
import HomescreenGuide from '../views/official/HomescreenGuide';
import Login from '../views/official/Login';
import Service from '../views/official/Service';

// Play Now: 遊戲頁面
import PlayNowLogin from '../views/play-now/Login';
import PlayNowLobbyTest from '../views/play-now/Lobby_test';
import PlayNowLobby from '../views/play-now/Lobby';
import ChargeSuccess from '../views/play-now/lobby/nav-views/charge/components/Success';
import ChargeFail from '../views/play-now/lobby/nav-views/charge/components/Fail';

// Errors
import NotFound from '../views/errors/NotFound';

// Official 頁面的選單
export const officialMenuItems = [
    {
        path: '/about-game',
        name: 'about-game',
        component: AboutGame,
        label: '遊戲介紹'
    },
    {
        path: '/topic',
        name: 'topic',
        component: Topic,
        label: '主題介紹'
    },
    {
        path: '/operate',
        name: 'operate',
        component: Operate,
        label: '操作說明'
    },
    {
        path: '/topup-points',
        name: 'topup-points',
        component: TopupPoints,
        label: '儲值點數'
    },
    {
        path: '/homescreen-guide',
        name: 'homescreen-guide',
        component: HomescreenGuide,
        label: '建立捷徑教學'
    }
];

// official 導向遊戲大廳的登入頁
export const officialLoginItem = {
    path: '/login',
    name: 'login',
    component: Login,
    label: '註冊/登入'
};

// official 其他靜態資訊頁面
export const officialOthers = [
    {
        path: '/service',
        name: 'service',
        component: Service,
        label: '服務支援中心'
    }
];
// export const officialOthers = [
//     {
//         path: '/terms-of-service',
//         name: 'terms-of-service',
//         component: TermsOfService,
//         label: '服務條款'
//     },
//     {
//         path: '/privacy-policy',
//         name: 'privacy-policy',
//         component: PrivacyPolicy,
//         label: '隱私權政策'
//     },
//     {
//         path: '/game-rule',
//         name: 'game-rule',
//         component: GameRule,
//         label: '遊戲規章'
//     }
// ];

// 遊戲大廳的登入頁
export const playNowItem = [
    {
        path: 'login',
        name: 'play-now-login',
        component: PlayNowLogin,
        label: '網頁版立即玩'
    },
    {
        path: 'lobby',
        name: 'play-now-lobby',
        component: PlayNowLobby,
        label: ''
    },
    {
        path: 'lobby_test',
        name: 'play-now-lobby2',
        component: PlayNowLobbyTest,
        label: ''
    },
    {
        path: 'charge/success',
        name: 'charge-success',
        component: ChargeSuccess,
        label: ''
    },
    {
        path: 'charge/fail',
        name: 'charge-fail',
        component: ChargeFail,
        label: ''
    }
];

// 設定路由
const routes = [
    // {
    //     path: '/',
    //     name: 'home-layout',
    //     component: HomeLayout,
    //     children: [{ path: '', name: 'home', component: Home }]
    // },
    {
        path: '/',
        name: 'official',
        component: OfficialLayout,
        children: [
            {
                path: '',
                name: 'official-default',
                redirect: '/login'
            },
            {
                path: '/topic/:id',
                name: 'topic-detail',
                component: () => import('@/components/topic/TopicDetail.vue'),
                props: true
            },
            {
                path: '/personal-center',
                name: 'personal-center',
                component: () => import('@/views/official/PersonalCenter.vue')
            },
            ...officialMenuItems, // 用於 official nav bar 選單的群組
            officialLoginItem, // 獨立按鈕
            ...officialOthers // 其他頁面
        ]
    },
    {
        path: '/play-now',
        name: 'play-now',
        component: PlayNowLayout,
        children: [
            {
                path: '',
                name: 'play-now-default',
                redirect: '/play-now/login'
            },
            ...playNowItem
        ]
    },
    { path: '/:catchAll(.*)*', name: 'not-found', component: NotFound }
];

// 路由配置
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }
        if (to.query.link) {
            return false; // 禁止自動滾動
        }
        return { top: 0 };
    }
});

// 權限保護: 沒有 token 禁止進入遊戲大廳頁面
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    const uStore = useUserInfoStore();
    if (to.name === 'personal-center' && !uStore.isLoggin) {
        next({ name: 'login' });
    }
    if (to.name === 'play-now-lobby' && !authStore.isAuthenticated) {
        next({ name: 'play-now-login' });
    }

    next();
});

export default router;
