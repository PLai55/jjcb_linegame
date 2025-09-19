import './assets/style.css';

import { createGtm } from '@gtm-support/vue-gtm';
import 'animate.css';
import 'aos/dist/aos.css';
import { createPinia } from 'pinia';
import DropdownMenu from 'v-dropdown-menu';
import { createApp } from 'vue';
import App from './App';
import router from './router';
import liff from '@line/liff';

// 手機用開發者工具 for dev環境
if (!import.meta.env.PROD && import.meta.env.VITE_APP_ENV === 'devlocal') {
    import('eruda').then((eruda) => {
        eruda.default.init();
    });
}
const app = createApp(App);

liff.init({
    liffId: import.meta.env.VITE_LIFF_ID
})
    .then(() => {
        console.log('LIFF initialized');
        console.log(liff.isInClient());
    })
    .catch((err) => {
        console.error('LIFF init error', err);
    });

app.use(createPinia());
app.use(router);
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
