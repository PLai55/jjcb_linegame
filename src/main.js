import './assets/main.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import Carousel3d from 'vue3-carousel-3d';
import 'vue3-carousel-3d/dist/index.css';
import DropdownMenu from 'v-dropdown-menu';
import VueVirtualScroller from 'vue-virtual-scroller';
import 'animate.css';
import 'aos/dist/aos.css';
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css';

import App from './App';
import router from './router';
import './style.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(Carousel3d);
app.use(DropdownMenu);
app.use(VueVirtualScroller);

app.mount('#app');
