import './assets/main.css';

import { createGtm } from '@gtm-support/vue-gtm';
import 'animate.css';
import 'aos/dist/aos.css';
import { createPinia } from 'pinia';
import DropdownMenu from 'v-dropdown-menu';
import { createApp } from 'vue';
import Carousel3d from 'vue3-carousel-3d';
import 'vue3-carousel-3d/dist/index.css';
import App from './App';
import router from './router';
import './style.css';

// 手機用開發者工具 for dev環境
if (!import.meta.env.PROD && import.meta.env.VITE_APP_ENV === 'devlocal') {
    import('eruda').then((eruda) => {
        eruda.default.init();
    });
}
const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(Carousel3d);
app.use(DropdownMenu);

// Google Tag Manager
if (import.meta.env.PROD) {
    app.use(
        createGtm({
            id: import.meta.env.VITE_GTM_ID,
            vueRouter: router,
            loadScript: true
        })
    );
}

app.mount('#app');
